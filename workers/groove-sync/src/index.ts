export interface Env {
  TABLE_ROOM: DurableObjectNamespace;
  GROOVE_LEADS?: KVNamespace;
}

const ALLOWED_ORIGINS = new Set([
  'https://meetgroove.com',
  'https://www.meetgroove.com',
  'https://meetgroove.pages.dev',
  'http://127.0.0.1:4321',
  'http://localhost:4321',
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed =
    origin && (ALLOWED_ORIGINS.has(origin) || origin.endsWith('.meetgroove.pages.dev'))
      ? origin
      : 'https://meetgroove.com';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

export class TableRoom implements DurableObject {
  private state: DurableObjectState;
  private latestState: string | null = null;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    // HTTP snapshot endpoint for initial / async load
    if (url.pathname.endsWith('/snapshot')) {
      const saved = this.latestState ?? (await this.state.storage.get<string>('latest'));
      return new Response(saved || 'null', {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // WebSocket upgrade for live 2-person table
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const role = url.searchParams.get('role') === 'host' ? 'host' : 'partner';

    this.state.acceptWebSocket(server, [role]);

    // Send latest snapshot immediately to newly joined partner
    const saved = this.latestState ?? (await this.state.storage.get<string>('latest'));
    if (saved) {
      try {
        server.send(saved);
      } catch {
        // ignore closed socket
      }
    }

    this.broadcastPeerCount();

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer) {
    if (typeof message !== 'string') return;
    if (message.length > 32768) return; // guard payload size

    try {
      const parsed = JSON.parse(message) as { type?: string };
      if (parsed.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
        return;
      }
      if (parsed.type === 'state') {
        this.latestState = message;
        await this.state.storage.put('latest', message);
        for (const sock of this.state.getWebSockets()) {
          if (sock !== ws) {
            try {
              sock.send(message);
            } catch {
              // ignore broken peer
            }
          }
        }
      }
    } catch {
      // ignore malformed messages
    }
  }

  async webSocketClose() {
    this.broadcastPeerCount();
  }

  async webSocketError() {
    this.broadcastPeerCount();
  }

  private broadcastPeerCount() {
    const sockets = this.state.getWebSockets();
    const count = sockets.length;
    const msg = JSON.stringify({ type: 'peers', count });
    for (const sock of sockets) {
      try {
        sock.send(msg);
      } catch {
        // ignore
      }
    }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    // Health check
    if (url.pathname === '/' || url.pathname === '/health') {
      return Response.json({ ok: true, service: 'groove-sync' }, { headers });
    }

    // Live 2-person table rooms: /room/:code or /room/:code/snapshot
    const roomMatch = url.pathname.match(/^\/room\/([A-Za-z0-9_-]{4,16})(\/snapshot)?$/);
    if (roomMatch) {
      const code = roomMatch[1].toUpperCase();
      const id = env.TABLE_ROOM.idFromName(code);
      const stub = env.TABLE_ROOM.get(id);
      const res = await stub.fetch(request);
      if (res.status === 101) return res;
      const outHeaders = new Headers(res.headers);
      Object.entries(headers).forEach(([k, v]) => outHeaders.set(k, v));
      return new Response(res.body, { status: res.status, headers: outHeaders });
    }

    // Physical deck waitlist counter
    if (url.pathname === '/api/waitlist-count' && request.method === 'GET') {
      let count = 0;
      if (env.GROOVE_LEADS) {
        const raw = await env.GROOVE_LEADS.get('count:physical-deck');
        count = raw ? Number(raw) || 0 : 0;
      }
      return Response.json({ ok: true, count, target: 100 }, { headers });
    }

    // Inquiry & waitlist capture (Workshops, Manager Kits, Physical Deck print run)
    if (url.pathname === '/api/inquiry' && request.method === 'POST') {
      try {
        const body = (await request.json()) as {
          topic?: string;
          name?: string;
          email?: string;
          company?: string;
          notes?: string;
        };
        const topic = String(body.topic || 'general').slice(0, 40);
        const name = String(body.name || '').trim().slice(0, 120);
        const email = String(body.email || '').trim().slice(0, 180);
        const company = String(body.company || '').trim().slice(0, 160);
        const notes = String(body.notes || '').trim().slice(0, 1200);

        if (!email || !email.includes('@')) {
          return Response.json({ ok: false, error: 'Valid email required' }, { status: 400, headers });
        }

        const record = {
          topic,
          name,
          email,
          company,
          notes,
          createdAt: new Date().toISOString(),
        };

        let waitlistCount: number | undefined;
        if (env.GROOVE_LEADS) {
          const key = `lead:${Date.now()}:${crypto.randomUUID().slice(0, 8)}`;
          await env.GROOVE_LEADS.put(key, JSON.stringify(record));
          if (topic === 'physical-deck') {
            const prev = Number((await env.GROOVE_LEADS.get('count:physical-deck')) || '0') || 0;
            waitlistCount = prev + 1;
            await env.GROOVE_LEADS.put('count:physical-deck', String(waitlistCount));
          }
        }

        return Response.json({ ok: true, saved: true, waitlistCount }, { headers });
      } catch {
        return Response.json({ ok: false, error: 'Invalid JSON body' }, { status: 400, headers });
      }
    }

    return Response.json({ ok: false, error: 'Not found' }, { status: 404, headers });
  },
};
