import { COMMERCE_CONFIG } from '../config/commerce';
import type { PartnerPayload } from './shareState';

export type LiveConnectionStatus = 'disconnected' | 'connecting' | 'live' | 'error';

export interface LiveTableClient {
  sendState: (payload: PartnerPayload) => void;
  close: () => void;
}

/**
 * Connects a Host or Partner browser to a Cloudflare Durable Object TableRoom
 * over WebSocket so card moves & spotlight changes sync live alongside Zoom.
 */
export function connectLiveTable({
  roomCode,
  role,
  onState,
  onPeers,
  onStatus,
}: {
  roomCode: string;
  role: 'host' | 'partner';
  onState?: (payload: PartnerPayload) => void;
  onPeers?: (count: number) => void;
  onStatus?: (status: LiveConnectionStatus) => void;
}): LiveTableClient {
  const baseHttp = COMMERCE_CONFIG.syncWorkerUrl.replace(/\/+$/, '');
  const baseWs = baseHttp.replace(/^https:/, 'wss:').replace(/^http:/, 'ws:');
  const cleanCode = roomCode.trim().toUpperCase();

  let ws: WebSocket | null = null;
  let closed = false;
  let pendingPayload: PartnerPayload | null = null;
  let pingTimer: number | null = null;
  let reconnectTimer: number | null = null;

  const open = () => {
    if (closed) return;
    onStatus?.('connecting');
    try {
      ws = new WebSocket(`${baseWs}/room/${encodeURIComponent(cleanCode)}?role=${role}`);
    } catch {
      onStatus?.('error');
      return;
    }

    ws.onopen = () => {
      onStatus?.('live');
      if (pendingPayload && ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'state', payload: pendingPayload }));
      }
      pingTimer = window.setInterval(() => {
        if (ws?.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'ping' }));
        }
      }, 25000);
    };

    ws.onmessage = (evt) => {
      try {
        const msg = JSON.parse(String(evt.data)) as {
          type?: string;
          count?: number;
          payload?: PartnerPayload;
        };
        if (msg.type === 'peers' && typeof msg.count === 'number') {
          onPeers?.(msg.count);
        } else if (msg.type === 'state' && msg.payload) {
          onState?.(msg.payload);
        }
      } catch {
        // ignore malformed packets
      }
    };

    ws.onerror = () => {
      onStatus?.('error');
    };

    ws.onclose = () => {
      if (pingTimer !== null) {
        window.clearInterval(pingTimer);
        pingTimer = null;
      }
      if (!closed) {
        onStatus?.('connecting');
        reconnectTimer = window.setTimeout(open, 2000);
      } else {
        onStatus?.('disconnected');
      }
    };
  };

  open();

  return {
    sendState(payload: PartnerPayload) {
      pendingPayload = payload;
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'state', payload }));
      }
    },
    close() {
      closed = true;
      if (pingTimer !== null) window.clearInterval(pingTimer);
      if (reconnectTimer !== null) window.clearTimeout(reconnectTimer);
      try {
        ws?.close();
      } catch {
        // ignore
      }
    },
  };
}

export async function fetchRoomSnapshot(roomCode: string): Promise<PartnerPayload | null> {
  const baseHttp = COMMERCE_CONFIG.syncWorkerUrl.replace(/\/+$/, '');
  try {
    const res = await fetch(`${baseHttp}/room/${encodeURIComponent(roomCode.toUpperCase())}/snapshot`);
    if (!res.ok) return null;
    const parsed = (await res.json()) as { type?: string; payload?: PartnerPayload } | null;
    return parsed?.payload ?? null;
  } catch {
    return null;
  }
}
