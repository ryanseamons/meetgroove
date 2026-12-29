export interface GrooveGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface GrooveGuide {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  subtitle: string;
  updatedNote: string;
  sections: GrooveGuideSection[];
}

/**
 * Humanized, 2026-updated versions of Ryan Seamons' original Groove guides
 * (Card Exercise, Career Roadmap + Personal Prototyping, 4 Truths, and 3 Simple Questions).
 * Written plainly in Ryan's voice with zero AI-speak or em dashes.
 */
export const GROOVE_GUIDES: GrooveGuide[] = [
  {
    id: 'card-exercise',
    tag: 'Core Exercise',
    readTime: '6 min read',
    title: 'How to Run the Career Cards Exercise',
    subtitle:
      'A 45-minute guided conversation for discovering what actually matters in your work right now, solo or with a manager, mentor, or spouse.',
    updatedNote: 'Updated from the 2020 Groove card guide for physical decks and remote 1:1s.',
    sections: [
      {
        heading: 'Why start with cards instead of a five-year plan',
        paragraphs: [
          'Most career conversations start with "Where do you see yourself in five years?" That question puts people on the spot. Half of us honestly do not know, and even when we think we do, industries and roles shift fast enough that five-year plans break before year two.',
          'The 50 Career Cards give you a better starting point: what matters most to you in your work right now? Working through the deck takes about 45 minutes. You can sort solo to clear your head, though the best breakthroughs happen when you invite a trusted manager, teammate, mentor, or spouse to listen while you talk through your picks.',
        ],
      },
      {
        heading: 'Step 1: Pick your 15 drivers',
        paragraphs: [
          'Separate the 50 cards into their five color categories (10 cards in each). Lay out one category at a time and pick the 3 words that matter most to you right now. Set those aside in your Drivers Pile and discard the other 7. Repeat for all five categories until you have 15 cards.',
          'If you get stuck deciding between a third and fourth card in a category, do not overthink it. Take 4 and keep moving. Talking out loud while you pick helps, especially if you have a partner sitting with you.',
        ],
        callout:
          'If you are the conversation partner: people often think they are coaching when they are actually giving advice. Listen more than you talk, reserve judgment, and remember you do not need all the answers. Your best prompt is simply, "Tell me more."',
      },
      {
        heading: 'Step 2: Narrow and stack to your Top 5',
        paragraphs: [
          'Shuffle your Drivers Pile and lay out 5 cards face-up. Draw the remaining cards one at a time and compare each one against your five face-up drivers. You have three choices: swap it in and discard the old card, discard the new card, or stack similar words together with the most accurate word on top.',
          'Stacking is where the real nuance shows up. Putting "Freedom" underneath "Autonomy," or "Curiosity" under "Learning," lets you keep the richness of why a word matters without watering down your top five.',
        ],
      },
      {
        heading: 'Step 3: Place them between Needs Met and Needs Not Met',
        paragraphs: [
          'Put the "Needs Met" card above your five drivers and the "Needs Not Met" card below them. Slide each driver up or down to show how well that need is being met in your current job today.',
          'Do not panic if three or four of your cards sit near the bottom. In real workshops, nearly half the room ends up with multiple unmet drivers. Seeing the gap on the table is not a failure; it is the exact diagnostic you needed.',
        ],
      },
      {
        heading: 'Step 4: Past, Future, Present',
        paragraphs: [
          'Once your cards are placed, walk through them using three simple angles (an approach Russ Laraway used at Google that lined up closely with what we saw in our own sessions):',
        ],
        bullets: [
          'Past: Tell me a story about why this driver matters to you. What has (or has not) felt fulfilling about it in earlier roles?',
          'Future: What kind of future work would make you feel engaged and energized? What details stand out (company size, team, scope, pace)?',
          'Present: What is one small move we could make soon to nudge this card up a little in your job today?',
        ],
      },
      {
        heading: 'Two honest questions people always ask',
        paragraphs: [
          'First: "What does this word actually mean? Does Leadership mean how I lead, or how company leadership treats me?" Both are fair. The cards are blank of definitions on purpose. Deciding what a word means to you right now is half the exercise.',
          'Second: "What if I do not feel safe sharing everything with my manager?" That is real, and it is sad how common it is. Share only what feels safe at work, and consider running the deck a second time with a mentor, close friend, or spouse where you can be completely unfiltered.',
        ],
      },
    ],
  },
  {
    id: 'career-roadmap',
    tag: 'Action Plan',
    readTime: '7 min read',
    title: 'The 1-Page Career Roadmap & Personal Prototyping',
    subtitle:
      'Turn your Top 5 drivers into small, low-risk career experiments instead of a rigid plan that goes stale in a drawer.',
    updatedNote: 'Updated from the original Career Roadmap guide and Oxford Personal Prototyping post.',
    sections: [
      {
        heading: 'Ground rules before you write anything down',
        paragraphs: [
          'Old version: pick a fixed destination and force a straight line to get there. New version: form clear hypotheses about what will fulfill you, then run small experiments to test them.',
        ],
        bullets: [
          'This is a living document. It should change as you learn.',
          'You own your career. Not your manager, not HR, not your parents. The only real way to fail at this exercise is filling it out just to please your boss.',
          'Bias toward small action. When in doubt, write down rough ideas and test one.',
          'Ask for help. Owning your career does not mean doing it alone.',
        ],
      },
      {
        heading: '1. Why: Your Top 5 drivers in one sentence',
        paragraphs: [
          'List your Top 5 drivers along with the key words stacked underneath them. Then write a single plain sentence that captures why those words matter together. Start with "I want a job where...", "I am most fulfilled when...", or "I do my best work when..."',
        ],
      },
      {
        heading: '2. What: Seven-minute brainstorm of possibilities',
        paragraphs: [
          'Set a quiet timer for seven minutes and list as many possible outcomes as you can without editing yourself. These can be a skill you want to build, a project you want to lead, a role you want to explore, or a personal rhythm you want to protect. They do not have to follow the standard ladder.',
          'When the timer stops, circle your top 5 ideas. You are not killing the rest; you are just choosing where to start.',
        ],
      },
      {
        heading: '3. How: Vet your ideas and prototype before committing',
        paragraphs: [
          'Most people get stuck moving from ideas to action for two reasons: they commit years to a path they never tested, or they love an idea and have no clue what step one looks like. Before enrolling in law school, talk to three lawyers about their actual Tuesdays. Before quitting to move cities, spend a long weekend living there.',
          'My MBA professor Daniel Snow (now at Oxford) taught a fast test called Personal Prototyping: write out your pros and cons, then ask yourself, "If I were forced to choose in the next 10 seconds, which option would I pick?" Live mentally inside that decision for 72 hours and notice how it actually feels. Then vet each top idea against five quick checks:',
        ],
        bullets: [
          'Fulfillment: Do I actually know I would enjoy this, or am I guessing?',
          'Feasible: Can I realistically pull off a version of this right now?',
          'Validation: Will this move my unmet drivers up, or just look good on LinkedIn?',
          'Enabled: Do I know the literal first step (a book, a person to shadow, a 15-minute coffee)?',
          'Equipped: What skill, tool, or support am I missing, and who can help unlock it?',
        ],
      },
      {
        heading: 'Now, Next, Later (and making it stick)',
        paragraphs: [
          'Put your top ideas down the left side of one page and make three columns: Now (this month), Next (this quarter), and Later (this year). Your "Now" column should be super concrete and low-risk. Your "Later" column can stay loose.',
          'Finally, do not tuck this sheet in a folder and forget it. Calendars beat to-do lists. Put 15 minutes on your calendar in 3 days to edit what feels off, then set check-ins at 1 week, 1 month, and every 3 months after that.',
        ],
      },
    ],
  },
  {
    id: 'four-truths',
    tag: 'For Managers',
    readTime: '5 min read',
    title: '4 Truths for Impactful Career Conversations',
    subtitle:
      'What actually separates a great 1:1 career talk from an awkward performance check-in.',
    updatedNote: 'Updated for 2026 (including revising the outdated 2010 "$75k happiness" stat).',
    sections: [
      {
        heading: '1. Keep career separate from performance',
        paragraphs: [
          'Performance looks backward at how an employee helped the company. Career looks forward at what the employee wants to learn, build, and experience next. Mixing them together ruins both, because nobody feels safe dreaming out loud while waiting to hear their rating.',
          'Block at least 45 minutes dedicated only to career, at least every six months (quarterly is better). Simply saying, "I want to spend this time listening to what matters to you," already sets you apart from most managers.',
        ],
      },
      {
        heading: '2. Skip the five-year crystal ball',
        paragraphs: [
          'When you ask someone where they want to be in five years, they usually name whatever title sits one rung above them so they sound ambitious. With AI and markets reshaping roles every year, five-year titles are guesswork anyway. Start with "What matters most in your career right now?" and let specific roles follow from their drivers.',
        ],
      },
      {
        heading: '3. Talk about more than compensation',
        paragraphs: [
          'Pay matters, especially when someone feels underpaid or stretched financially. (Older articles used to claim happiness stopped rising past $75,000, though newer research showed money keeps helping well past that.) Still, compensation alone will not rescue a miserable week.',
          'When I was picking an MBA program, one school had an average starting salary over $50k higher than another. Digging in, most of that gap came from 80-hour investment banking jobs in New York. With three young kids at home, base salary was not the whole scorecard. Flexibility, trust, autonomy, and learning are what make people excited to stay.',
        ],
      },
      {
        heading: '4. Build small experiments inside their current role',
        paragraphs: [
          'When I managed a call center of around 80 people, I asked one of my call managers what he actually wanted to grow into. He told me he was drawn to organizational design and development. I wrote it down. Over the next several months, I carved out small org-design problems inside our 80-person team for him to tackle. He solved real problems for us while practicing the exact craft he wanted next.',
          'Your people are going to grow with or without you. You can either help them test small experiments on your team, or wave goodbye when they leave to find them somewhere else.',
        ],
      },
    ],
  },
  {
    id: 'role-clarity-three-questions',
    tag: 'Role Clarity & Alignment',
    readTime: '5 min read',
    title: '3 Simple Questions to Fix Team Misalignment',
    subtitle:
      'A fast, human framework from Google Research Sprints for getting on the same page with your manager, direct reports, or partner.',
    updatedNote: 'Distilled from Ryan’s 2020 Groove alignment and Management by Design drafts.',
    sections: [
      {
        heading: 'Why alignment needs a shared moving platform',
        paragraphs: [
          'Misalignment wears people down the way bad tire alignment shreds rubber. In physics, if you put out-of-sync metronomes on a solid table, they stay chaotic forever. Put them on a light board rolling on two cans (a shared moving platform) and they sync up within a minute.',
          'Conversations and living one-page documents act as that shared platform at work. One of the biggest reasons smart employees miss expectations is not laziness. They simply lack context on what success actually looks like today.',
        ],
      },
      {
        heading: 'The 3 questions',
        paragraphs: [
          'Based on Google’s Research Sprint interview structure, these three plain questions move any 1:1 from surface status updates to real clarity:',
        ],
        bullets: [
          '1. What are you trying to accomplish? (Variations: What does success look like for you this quarter? What does your real week look like?)',
          '2. How is that going today? (Variations: What is working well? Where are you hitting friction?)',
          '3. What could be better? (Variations: If you woke up tomorrow and the biggest blocker was gone, how would you know? What could I do to help?)',
        ],
      },
      {
        heading: 'How to ask so people tell you the truth',
        paragraphs: [
          'Prime the conversation upfront: "I am genuinely trying to understand and make things better, so feel free to be blunt. You will not hurt my feelings."',
          'Watch out for closed yes/no questions ("Did you like the new process?") and leading questions ("Do you agree that launch was a disaster?"). Start follow-ups with What, Why, or How, then stay quiet long enough for them to think.',
        ],
      },
    ],
  },
];

export const UPCOMING_PREMIUM_RESOURCES = [
  {
    num: '01',
    title: 'Personalized Top-5 Driver Field Guide',
    summary:
      'Generated around your exact 5 drivers and the tensions between them (like Autonomy vs. Stability): what each driver looks like when fed vs. starved, early warning signs, and three 30-day experiments.',
  },
  {
    num: '02',
    title: 'The "Before You Quit" Opportunity Audit',
    summary:
      'A step-by-step map to find hidden projects, lateral moves, and internal allies in your current company before jumping ship, with copy-paste email and Slack scripts.',
  },
  {
    num: '03',
    title: 'The Offer & Interview Scorecard',
    summary:
      'Turn your Top 5 cards into reverse-interview questions for hiring managers and peers so you never trade away your #1 driver for a slightly higher base salary.',
  },
  {
    num: '04',
    title: 'When Everything Is Unmet (Burnout Triage)',
    summary:
      'Diagnose whether the gap is your job, your manager, your company, or your own boundaries, and pick the single card to lift 15% first.',
  },
  {
    num: '05',
    title: 'Kitchen-Table Edition (Spouse & Partner Guide)',
    summary:
      'A 30-minute side-by-side conversation guide for comparing two Top-5 spreads and aligning career risks, pace, and family seasons.',
  },
  {
    num: '06',
    title: 'The Manager’s Quarterly Team Rhythm Kit',
    summary:
      'Pre-work invite messages, 45-minute 1:1 run-of-show, private notes sheet, and quarterly 15-minute check-in cadence for rolling Career Cards out to a team in one week.',
  },
];
