export interface GrooveGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface GrooveGuideNextStep {
  prompt: string;
  ctaLabel: string;
  target: '/cards' | '/tools';
}

export interface GrooveGuide {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  subtitle: string;
  updatedNote: string;
  sections: GrooveGuideSection[];
  nextStep: GrooveGuideNextStep;
}

export interface InteractiveToolPreview {
  num: string;
  title: string;
  summary: string;
}

/**
 * Groove written guides in Ryan Seamons' voice, updated for 2026.
 * Plain, direct prose with zero em dashes and honest practical steps.
 */
export const GROOVE_GUIDES: GrooveGuide[] = [
  {
    id: 'card-exercise',
    tag: 'Core Exercise',
    readTime: '6 min read',
    title: 'How to Run the Career Cards Exercise',
    subtitle:
      'Sort 50 single-word cards in about 15 minutes, then spend 30 to 45 minutes talking through them with a manager, mentor, or spouse.',
    updatedNote: 'Updated from the 2020 Groove card guide for physical decks and remote 1:1s.',
    sections: [
      {
        heading: 'Why start with cards instead of a five-year plan',
        paragraphs: [
          'A lot of career conversations open with "Where do you see yourself in five years?" That puts people on the spot. Half of us honestly don\'t know, and even when we think we have an answer, roles and industries move fast enough that five-year plans break before year two.',
          'The 50 Career Cards give you a simpler starting point: what matters most to you in your work right now? Sorting the full deck takes about 15 minutes on your own (or about 2 minutes if you just want to try the free 10-card sample). If you sit down to talk through your cards with a manager, teammate, mentor, or spouse, plan on 30 to 45 minutes.',
        ],
      },
      {
        heading: 'Step 1: Pick 15 cards across five categories',
        paragraphs: [
          'Separate the 50 cards into their five color categories (10 cards each). Lay out one category at a time and pick the 3 words that matter most to you right now. Set those aside in your Drivers Pile and discard the other 7. Repeat across all five categories until you have 15 cards.',
          'If you get stuck deciding between a third and fourth card in a category, don\'t overthink it. Take 4 and keep moving. Talking out loud while you pick helps, especially if someone else is sitting across the table.',
        ],
        callout:
          'If you are the conversation partner: people often think they are coaching when they are jumping straight to advice. Listen more than you talk, hold back judgment, and remember you don\'t need all the answers. Your best prompt is simply, "Tell me more."',
      },
      {
        heading: 'Step 2: Narrow and stack down to Top 5',
        paragraphs: [
          'Shuffle your 15 cards and lay out 5 face-up. Draw the remaining cards one at a time and compare each one against the five in front of you. You have three choices: swap it in and discard the old card, discard the new card, or stack similar words together with the word that fits best on top.',
          'Stacking is where the nuance shows up. Tucking "Freedom" under "Autonomy," or "Curiosity" under "Learning," lets you keep why a word matters without watering down your top five.',
        ],
      },
      {
        heading: 'Step 3: Place them between Needs Met and Needs Not Met',
        paragraphs: [
          'Put the "Needs Met" card above your five drivers and the "Needs Not Met" card below them. Slide each card up or down to show how well that need is being met in your current job today.',
          'Don\'t panic if three or four cards end up near the bottom. In workshops I\'ve run, close to half the room lands with multiple unmet cards. Putting that gap on the table gives you something concrete to talk about instead of a vague sense that work feels off.',
        ],
      },
      {
        heading: 'Step 4: Walk through Past, Future, and Present',
        paragraphs: [
          'Once your cards are placed, talk through them using three simple angles (an approach Russ Laraway used at Google that lined up closely with what worked in our own sessions):',
        ],
        bullets: [
          'Past: Tell me a story about why this word matters to you. What has (or hasn\'t) felt good about it in earlier jobs?',
          'Future: What kind of work would leave you energized? What details stand out (company size, team, scope, pace)?',
          'Present: What is one small change we could test soon to nudge this card up a little in your job today?',
        ],
      },
      {
        heading: 'Two honest questions people always ask',
        paragraphs: [
          'First: "What does this word mean? Does Leadership mean how I lead, or how company leadership treats me?" Either one is fair. There are no definitions printed on the cards on purpose. Deciding what a word means to you right now is half the exercise.',
          'Second: "What if I don\'t feel safe sharing everything with my manager?" That happens a lot, and it\'s worth taking seriously. Share only what feels safe at work, and consider running the deck a second time with a mentor, close friend, or spouse where you can be completely unfiltered.',
        ],
      },
    ],
    nextStep: {
      prompt:
        'Try the free 10-card sample (about 2 minutes, no sign-in) or sort the full 50-card deck.',
      ctaLabel: 'Open Career Cards',
      target: '/cards',
    },
  },
  {
    id: 'before-you-quit',
    tag: 'Before Leaving',
    readTime: '6 min read',
    title: 'Before You Quit: Finding Room Inside Your Current Job',
    subtitle:
      'Test what you can reshape inside your current role before spending three months interviewing somewhere new.',
    updatedNote: 'Added in 2026 alongside the Redesign My Week and Offer Scorecard tools.',
    sections: [
      {
        heading: 'Start with last week\'s calendar',
        paragraphs: [
          'I\'m curious how many of us would be willing to ask a company we\'ve never worked for if we could work from home on Fridays, but wouldn\'t ask the person we\'ve worked for for 3 years.',
          'And maybe you have asked. Maybe that\'s part of the reason you\'re looking for another job.',
          'One of the things I\'d encourage you to do before you leave is pull up your calendar from last week. If you were starting a new job on Monday, which of those meetings would you be pretty excited to never go to again? Pick one. Who decided you needed to be in that meeting? How long ago was that? And does the person who made that decision even work there anymore?',
        ],
      },
      {
        heading: 'Separate the job from how your week is set up',
        paragraphs: [
          'When work starts wearing you down, it\'s easy to assume the whole role is broken and the only fix is a new badge. Look at your Top 5 cards first. Usually one or two cards are sitting near the bottom while the others are doing fine.',
          'List 6 to 10 recurring chunks of your week with rough hours next to each. Tag which of your Top 5 cards each one feeds, and be blunt about the ones that feed nothing. Then split the changes you want into two columns: things you can adjust this week without asking permission, and things that need a quick conversation with your manager.',
        ],
      },
      {
        heading: 'Ask for a two-week test instead of a permanent rule',
        paragraphs: [
          'Managers hesitate when a request sounds permanent ("can I stop doing support forever" or "can I switch teams"). A reversible 14-day test is much easier to say yes to, because neither of you has to bet the whole year on it.',
          'Keep the ask small and specific. Decide what you\'re willing to trade or keep covered so your manager isn\'t left guessing where the dropped work goes.',
        ],
        callout:
          'Example message you can adapt: "Hey, I looked at my week and I\'m spending about 5 hours across these two syncs while the Q2 spec keeps slipping. Could I skip the Tuesday one for the next two weeks and drop a short written update in Slack beforehand? If anything falls through the cracks, I\'ll jump right back in."',
      },
      {
        heading: 'If you do have an offer, leave the unknowns blank',
        paragraphs: [
          'Some jobs should be quit. Maybe your manager won\'t budge, or the company is heading somewhere you don\'t want to follow. If you\'re weighing an internal move or an outside offer, put your current job next to the new role across your Top 5 cards.',
          'The trick is refusing to guess on the things you haven\'t verified yet. You probably know your current manager\'s habits and team pace pretty well, while the new role is still mostly recruiting polish. Leave every unknown cell blank, and turn each blank into a direct question for the hiring manager or a future teammate before you sign.',
        ],
      },
    ],
    nextStep: {
      prompt:
        'Map last week\'s hours against your Top 5, compare an offer side by side, or plan a 14-day test.',
      ctaLabel: 'Open Interactive Tools',
      target: '/tools',
    },
  },
  {
    id: 'career-conversation',
    tag: 'For Managers',
    readTime: '5 min read',
    title: '4 Truths for Career Conversations',
    subtitle:
      'What makes a 30 to 45 minute career 1:1 useful instead of an awkward performance check-in.',
    updatedNote: 'Updated for 2026 (including revising the outdated 2010 "$75k happiness" stat).',
    sections: [
      {
        heading: '1. Keep career separate from performance',
        paragraphs: [
          'Performance looks backward at how someone helped the company. Career looks forward at what that person wants to learn, build, and experience next. Mixing them in the same meeting ruins both, because nobody feels safe dreaming out loud while waiting to hear their rating.',
          'Put 30 to 45 minutes on the calendar dedicated only to career, at least every six months (quarterly is better). Just saying, "I want to spend this time listening to what matters to you," already sets you apart from a lot of managers.',
        ],
      },
      {
        heading: '2. Skip the five-year crystal ball',
        paragraphs: [
          'When you ask someone where they want to be in five years, they usually name whatever title sits one rung above them so they sound ambitious. With AI and markets shifting roles every year, five-year titles are mostly guesswork anyway. Start with "What matters most in your work right now?" and let specific roles grow out of their drivers.',
        ],
      },
      {
        heading: '3. Talk about more than compensation',
        paragraphs: [
          'Pay matters, especially when someone feels underpaid or stretched financially. (Older articles used to claim happiness stopped rising past $75,000, though newer research showed money keeps helping well past that.) Still, compensation alone won\'t rescue a miserable week.',
          'When I was picking an MBA program, one school had an average starting salary over $50k higher than another. Digging in, a huge chunk of that gap came from 80-hour investment banking jobs in New York. With three young kids at home, base salary was only one line on the scorecard. Flexibility, trust, autonomy, and learning are what make people glad to stay.',
        ],
      },
      {
        heading: '4. Build small experiments inside their current role',
        paragraphs: [
          'When I managed a call center of around 80 people, I asked one of my call managers what he wanted to grow into. He told me he was drawn to organizational design and development. I wrote it down. Over the next several months, I carved out small org-design problems inside our 80-person group for him to tackle. He solved hard problems for the team while practicing the exact work he wanted to do next.',
          'Your people are going to grow with or without you. You can help them test small experiments on your team, or wave goodbye when they leave to find them somewhere else.',
        ],
      },
    ],
    nextStep: {
      prompt:
        'Try sorting the cards yourself before handing them to your team, or run a live 2-person sort together.',
      ctaLabel: 'Open Career Cards',
      target: '/cards',
    },
  },
  {
    id: 'career-roadmap',
    tag: 'Action Plan',
    readTime: '7 min read',
    title: 'The 1-Page Career Roadmap & Personal Prototyping',
    subtitle:
      'Turn your Top 5 drivers into small, low-risk experiments instead of a rigid plan that sits untouched in a folder.',
    updatedNote: 'Updated from the original Career Roadmap guide and Personal Prototyping notes.',
    sections: [
      {
        heading: 'Ground rules before you write anything down',
        paragraphs: [
          'Instead of picking a fixed destination and forcing a straight line to get there, treat your career plan like a short set of hypotheses you can test in the next few weeks.',
        ],
        bullets: [
          'Keep it a living document. It should change as you learn what fits.',
          'You own your career (not your manager, HR, or your parents). Filling this out just to please your boss misses the point.',
          'Lean toward small action. Rough ideas you test beat polished plans you leave in a drawer.',
          'Ask for help. Owning your career doesn\'t mean doing every part alone.',
        ],
      },
      {
        heading: '1. Why: Your Top 5 drivers in one sentence',
        paragraphs: [
          'List your Top 5 drivers along with the words stacked underneath them. Then write one plain sentence that ties them together. Start with "I want a job where...", "I\'m happiest at work when...", or "I do my best work when..."',
        ],
      },
      {
        heading: '2. What: Seven-minute brainstorm of possibilities',
        paragraphs: [
          'Set a quiet timer for seven minutes and write down as many possible directions as you can without editing yourself. They can be a skill you want to build, a project you want to lead, a role you want to test, or a weekly schedule you want to protect. They don\'t have to follow the standard ladder.',
          'When the timer stops, circle your top 5 ideas. You aren\'t throwing away the rest; you\'re just picking where to start.',
        ],
      },
      {
        heading: '3. How: Prototype before you bet the year on it',
        paragraphs: [
          'People usually stall out for two reasons: they commit years to a path they never tested, or they like an idea and have no clue what step one looks like. Before enrolling in law school, talk to three lawyers about their ordinary Tuesdays. Before moving cities, spend a long weekend living there.',
          'My MBA professor Daniel Snow (now at Oxford) taught a quick test called Personal Prototyping: write out your pros and cons, then ask yourself, "If I were forced to choose in the next 10 seconds, which option would I pick?" Sit mentally inside that choice for 72 hours and notice how it feels. Then run each top idea past five quick checks:',
        ],
        bullets: [
          'Fulfillment: Do I know I\'d enjoy this, or am I guessing?',
          'Feasible: Can I pull off a small version of this right now?',
          'Validation: Will this nudge my unmet drivers up, or just look good on LinkedIn?',
          'Enabled: Do I know the literal first step (a book, a person to shadow, a 15-minute coffee)?',
          'Equipped: What skill, tool, or support am I missing, and who could help me get it?',
        ],
      },
      {
        heading: 'Now, Next, Later (and putting it on your calendar)',
        paragraphs: [
          'Put your top ideas down the left side of one page and make three columns: Now (this month), Next (this quarter), and Later (this year). Keep your "Now" column concrete and low-risk. Your "Later" column can stay loose.',
          'Calendars beat to-do lists. Put 15 minutes on your calendar in 3 days to edit what feels off, then set short check-ins at 1 week, 1 month, and every 3 months after that.',
        ],
      },
    ],
    nextStep: {
      prompt:
        'Pick one unmet card from your Top 5 and turn it into a 14-day test with a calendar reminder.',
      ctaLabel: 'Build a Two-Week Test',
      target: '/tools',
    },
  },
  {
    id: 'upskill-alignment',
    tag: 'Upskilling & Clarity',
    readTime: '5 min read',
    title: 'Upskilling & Role Clarity: 3 Questions That Fix Misalignment',
    subtitle:
      'Pick skills that match your drivers and use three plain questions from Google Research Sprints to get on the same page with your manager.',
    updatedNote: 'Updated for 2026 from the Groove Upskill Field Guide and alignment notes.',
    sections: [
      {
        heading: 'Learn on live work before buying another course',
        paragraphs: [
          'With AI tools changing what\'s worth learning every few months, stockpiling generic certificates rarely moves the needle on how your week feels. Start from your Top 5 cards instead. If "Learning" or "Impact" is sitting low, ask what live project inside your current team would force you to pick up a skill you want in the next 30 days.',
          'Before you carve out that stretch project, make sure you and your manager agree on what success looks like in your current role. Otherwise, adding a new skill stretch just piles extra work on top of unclear expectations.',
        ],
      },
      {
        heading: 'Why alignment needs a shared moving platform',
        paragraphs: [
          'Misalignment wears people down the way bad tire alignment shreds rubber. In physics, if you put out-of-sync metronomes on a solid table, they stay chaotic forever. Put them on a light board rolling on two cans (a shared moving platform) and they sync up within a minute.',
          'Honest conversations and living one-page documents act as that shared platform at work. When smart employees miss expectations, it\'s rarely laziness. Usually they just lack clear context on what matters most this quarter.',
        ],
      },
      {
        heading: 'The 3 questions',
        paragraphs: [
          'Adapted from Google\'s Research Sprint interview structure, these three plain questions move a 1:1 from status updates to clarity:',
        ],
        bullets: [
          '1. What are you trying to accomplish? (Or: What does success look like for you this quarter? What does your week look like right now?)',
          '2. How is that going today? (Or: What is working well? Where are you hitting friction?)',
          '3. What could be better? (Or: If you woke up tomorrow and the biggest blocker was gone, how would you know? What could I do to help?)',
        ],
      },
      {
        heading: 'How to ask so people tell you the truth',
        paragraphs: [
          'Say it upfront: "I\'m genuinely trying to understand and make things better, so feel free to be blunt. You won\'t hurt my feelings."',
          'Watch out for yes/no questions ("Did you like the new process?") and leading questions ("Do you agree that launch was rough?"). Start follow-ups with What, Why, or How, then stay quiet long enough for the other person to think.',
        ],
      },
    ],
    nextStep: {
      prompt:
        'See how your Top 5 drivers translate into concrete manager asks, or rehearse the 1:1 ahead of time.',
      ctaLabel: 'Explore Interactive Tools',
      target: '/tools',
    },
  },
];

/**
 * Live interactive tools built into the /tools workspace (included in Full Digital $29 and Physical + Digital $49).
 */
export const INTERACTIVE_TOOLS_OVERVIEW: InteractiveToolPreview[] = [
  {
    num: '01',
    title: 'Your Top-5 Field Guide',
    summary:
      'Assembled dynamically from your exact 5 cards: what each driver looks like when fed vs. starved, concrete asks to test with a manager, pairwise tension notes (like Stability next to Autonomy), and a Self-Determination Theory lens.',
  },
  {
    num: '02',
    title: 'Redesign My Week',
    summary:
      'Enter 6 to 10 recurring weekly responsibilities with rough hours, tag which Top 5 card each one feeds (or "Feeds nothing"), and adjust next week\'s hours inside the same total cap.',
  },
  {
    num: '03',
    title: 'Offer & Role Scorecard',
    summary:
      'Put your current job next to an internal move or outside offer across your Top 5. Unknowns stay visibly blank, generating reverse-interview questions and a "Consider the opposite" check.',
  },
  {
    num: '04',
    title: 'Two-Week Test & If-Then Builder',
    summary:
      'Turn one unmet card into a reversible 14-day test. Log your predicted Needs Met score beforehand, write a "When [moment], I will [action]" plan, and export a Day-14 .ics calendar reminder.',
  },
  {
    num: '05',
    title: 'Bring-Your-Own-AI Prompt Pack',
    summary:
      'Zero AI inside the card sort itself. Afterward, copy your sort (with checkboxes to strip private notes) into two anti-sycophancy coaching prompts or download groove-career-coach-skill.md for Claude, ChatGPT, or Gemini.',
  },
];
