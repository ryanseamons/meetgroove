export type SdtLens = 'autonomy' | 'competence' | 'relatedness';

export interface DriverProfile {
  id: string;
  sdtLens: SdtLens;
  whenFed: string;
  whenStarved: string;
  managerAsk: string;
  twoWeekExperiment: string;
}

export interface TensionPair {
  id: string;
  cardIds: [string, string];
  title: string;
  friction: string;
  question: string;
}

export const SDT_LENS_META: Record<
  SdtLens,
  { label: string; shortNote: string; color: string; tint: string }
> = {
  autonomy: {
    label: 'Autonomy',
    shortNote: 'Choice over how you work, what you back, and how work fits your life.',
    color: '#D8833B',
    tint: 'rgba(216, 131, 59, 0.16)',
  },
  competence: {
    label: 'Competence',
    shortNote: 'Getting better at hard things, seeing your work land, and knowing where you stand.',
    color: '#2B6CA3',
    tint: 'rgba(43, 108, 163, 0.16)',
  },
  relatedness: {
    label: 'Relatedness',
    shortNote: 'Working with people you trust, respect, and genuinely want to help win.',
    color: '#6CA13B',
    tint: 'rgba(108, 161, 59, 0.16)',
  },
};

export const DRIVER_PROFILES: Record<string, DriverProfile> = {
  // 1. Interpersonal Values
  integrity: {
    id: 'integrity',
    sdtLens: 'relatedness',
    whenFed:
      'You can tell the truth in a meeting without editing it for politics, and the company keeps the promises it makes to customers and staff.',
    whenStarved:
      'You catch yourself softening bad news, defending decisions you quietly disagree with, or watching leadership say one thing in public and do another.',
    managerAsk:
      'When we have to ship a rough trade-off, can we be plain about the downside with the team instead of spinning it?',
    twoWeekExperiment:
      'In your next two weekly updates, include one honest miss or open risk alongside your wins and notice how people respond.',
  },
  respect: {
    id: 'respect',
    sdtLens: 'relatedness',
    whenFed:
      'People listen when you speak, show up on time, and treat your judgment as worth hearing even when they disagree.',
    whenStarved:
      'Your calendar gets overwritten without asking, your ideas only land when someone more senior repeats them, or feedback comes out sharp and dismissive.',
    managerAsk:
      'Before my priorities get reshuffled mid-week, can we do a quick check on what drops so my time and commitments stay clear?',
    twoWeekExperiment:
      'For 14 days, decline or reschedule any meeting that lands on your calendar with no agenda and less than 24 hours notice.',
  },
  purpose: {
    id: 'purpose',
    sdtLens: 'autonomy',
    whenFed:
      'You can draw a straight line from the spreadsheet, code, or conversation in front of you to a person whose day got better because of it.',
    whenStarved:
      'Work feels like busywork for an internal metric nobody outside the building would miss if it vanished tomorrow.',
    managerAsk:
      'Can you tie our quarterly goals back to the specific customer problem we are trying to solve, so I can judge trade-offs myself?',
    twoWeekExperiment:
      'Talk to two customers or end users in the next two weeks and bring one quote from them into your team standup.',
  },
  appreciation: {
    id: 'appreciation',
    sdtLens: 'relatedness',
    whenFed:
      'People notice the unglamorous work you do to keep things running and thank you specifically instead of saving it for a generic quarterly shoutout.',
    whenStarved:
      'You only hear from leadership when something breaks, and clean execution disappears straight into the next pile of tasks.',
    managerAsk:
      'It helps me stay energized when I hear what specifically landed well alongside what needs fixing. Can we spend two minutes on that in our 1:1?',
    twoWeekExperiment:
      'Send three specific thank-you notes to teammates this fortnight naming the exact thing they did, and track whether the tone around you shifts.',
  },
  influence: {
    id: 'influence',
    sdtLens: 'competence',
    whenFed:
      'You are in the room early enough to shape the direction, and leaders ask for your read before the plan is already locked.',
    whenStarved:
      'You get handed finished decisions to execute and only find out about major changes after they are announced.',
    managerAsk:
      'On the next project that affects my area, can I share a one-page view during the planning stage before the scope is set?',
    twoWeekExperiment:
      'Write a short, concrete recommendation memo on one messy problem your team keeps complaining about and share it with two decision-makers.',
  },
  mentorship: {
    id: 'mentorship',
    sdtLens: 'relatedness',
    whenFed:
      'You have someone further down the road giving you candid advice, or you have dedicated time to help newer teammates find their footing.',
    whenStarved:
      'Every week is pure task execution with no one stretching your thinking and no room to pass on what you have learned.',
    managerAsk:
      'Could you introduce me to one senior person outside our immediate team I could grab 30 minutes with, or pair me with a newer hire to onboard?',
    twoWeekExperiment:
      'Offer two 30-minute office-hour slots over the next two weeks to a junior colleague, or invite one person you admire to coffee with two focused questions.',
  },
  inclusion: {
    id: 'inclusion',
    sdtLens: 'relatedness',
    whenFed:
      'Quiet voices get airtime in meetings, context is shared openly instead of in side channels, and different backgrounds are treated as normal.',
    whenStarved:
      'Decisions get made in an inner circle before the meeting starts, or the loudest two people run every conversation.',
    managerAsk:
      'Can we try collecting written thoughts for five minutes before open debate in our team meeting so everyone gets heard?',
    twoWeekExperiment:
      'For the next two weeks, make a point of inviting one quieter teammate to weigh in first on a topic they know well.',
  },
  community: {
    id: 'community',
    sdtLens: 'relatedness',
    whenFed:
      'You know the people you work with as humans, people check in when someone is swamped, and you don’t feel like a lone contractor.',
    whenStarved:
      'Days pass with only transactional Slack pings and status updates, leaving you feeling isolated even on a full team.',
    managerAsk:
      'Could we add a low-key monthly team lunch or informal show-and-tell that is strictly optional and not about status reporting?',
    twoWeekExperiment:
      'Set up two 20-minute non-work catch-ups with teammates you rarely talk to outside project threads.',
  },
  empathy: {
    id: 'empathy',
    sdtLens: 'relatedness',
    whenFed:
      'When someone is dealing with a rough week at home or a hard mistake at work, the team leads with care before jumping to blame.',
    whenStarved:
      'People treat teammates like interchangeable resources and brush past obvious burnout or personal stress to hit a date.',
    managerAsk:
      'When we review a missed target, can we look at what got in the team’s way first before assigning fault?',
    twoWeekExperiment:
      'Start your next four 1:1s or peer check-ins by asking how the person is holding up outside the task list, and leave room for an honest answer.',
  },
  service: {
    id: 'service',
    sdtLens: 'relatedness',
    whenFed:
      'You spend meaningful time directly helping customers, teammates, or users get unstuck and can see the relief when a problem is solved.',
    whenStarved:
      'You are stuck managing internal politics or abstract decks far away from anyone you can directly help.',
    managerAsk:
      'Can I spend two hours a week jumping into live support tickets or customer calls so I stay close to the people we serve?',
    twoWeekExperiment:
      'Pick one nagging friction point for another team or a customer group and fix it end-to-end within 14 days.',
  },

  // 2. Lifestyle Values
  'taking-risks': {
    id: 'taking-risks',
    sdtLens: 'autonomy',
    whenFed:
      'You get to place bold bets where the upside is worth the chance of looking wrong, and failed tests are treated as useful data.',
    whenStarved:
      'Every new idea gets sanded down by committees until it is safe, slow, and barely different from last year.',
    managerAsk:
      'Can we carve out 10% of my time this month for one unproven bet with a clear stop date if it doesn’t work?',
    twoWeekExperiment:
      'Pitch and run one small, reversible experiment that you have been sitting on because it felt slightly unconventional.',
  },
  freedom: {
    id: 'freedom',
    sdtLens: 'autonomy',
    whenFed:
      'You have room to arrange your hours, pick your tools, and work without feeling watched or boxed into rigid routines.',
    whenStarved:
      'Your calendar is wall-to-wall mandatory blocks, you have to ask permission for small schedule tweaks, or someone tracks when your Slack dot turns green.',
    managerAsk:
      'As long as I hit our shared deadlines and stay responsive during core hours, can I manage the rest of my schedule on my own?',
    twoWeekExperiment:
      'Block two half-days over the next two weeks with zero meetings and work from a different spot or at your best energy hours.',
  },
  fun: {
    id: 'fun',
    sdtLens: 'relatedness',
    whenFed:
      'There is easy laughter in meetings, people enjoy building together, and work has enough lightness that Monday doesn’t feel heavy.',
    whenStarved:
      'Every interaction feels grim, overly formal, or tense, like nobody is allowed to enjoy the work they spend 40 hours a week doing.',
    managerAsk:
      'Can I host a 15-minute lighthearted demo or trivia opener at the start of our next team all-hands?',
    twoWeekExperiment:
      'Bring one playful detail into your week (a live pairing session, a Friday demo of weird edge cases, or a coffee walk meeting) and see what happens to your energy.',
  },
  learning: {
    id: 'learning',
    sdtLens: 'competence',
    whenFed:
      'You are picking up skills you could not do six months ago, working alongside sharp peers, and getting honest feedback that stretches you.',
    whenStarved:
      'You can do your entire week on autopilot, repeating problems you solved years ago with nobody pushing your thinking.',
    managerAsk:
      'Is there a project coming up next month that is slightly outside my current skill set where I could shadow or own a piece?',
    twoWeekExperiment:
      'Protect two 60-minute study blocks over the next 14 days to learn one specific skill and apply it to an active work task right away.',
  },
  adventure: {
    id: 'adventure',
    sdtLens: 'autonomy',
    whenFed:
      'Your work brings new places, unfamiliar markets, or fresh challenges that break up the routine and keep you curious about what is next.',
    whenStarved:
      'Every week looks identical from the same desk with the same small set of predictable tasks.',
    managerAsk:
      'When customer visits, conferences, or cross-office projects come up this quarter, can you put my name in the hat?',
    twoWeekExperiment:
      'Volunteer for one task outside your usual lane (a customer site visit, a new market research sprint, or partnering with a different department).',
  },
  courage: {
    id: 'courage',
    sdtLens: 'autonomy',
    whenFed:
      'Hard truths get named out loud, leaders back people who take principled stands, and you get to tackle intimidating problems head-on.',
    whenStarved:
      'Everyone tiptoes around obvious elephants in the room, and raising a tough issue gets labeled as being difficult.',
    managerAsk:
      'If I see a blind spot in our current plan, how do you prefer I bring it up directly so we can deal with it early?',
    twoWeekExperiment:
      'Have one honest conversation you have been putting off for weeks, keeping it calm, specific, and focused on a workable next step.',
  },
  balance: {
    id: 'balance',
    sdtLens: 'autonomy',
    whenFed:
      'When work ends for the day, you can genuinely close the laptop without guilt, and your evenings and weekends stay yours.',
    whenStarved:
      'Urgent pings bleed into dinner, you check email in bed, and you are too drained on Friday night to enjoy the life you are working for.',
    managerAsk:
      'Unless something is truly on fire, can we agree that after-hours messages can wait until the next morning?',
    twoWeekExperiment:
      'Set a hard shutdown time four days a week for 14 days, turn off work notifications on your phone after that hour, and log whether anything broke.',
  },
  sustainability: {
    id: 'sustainability',
    sdtLens: 'autonomy',
    whenFed:
      'The pace feels steady enough that you could keep doing this for years without burning out or borrowing energy from next month.',
    whenStarved:
      'Every sprint is treated like an emergency, recovery weeks never happen, and you feel yourself getting crispier and more cynical.',
    managerAsk:
      'My current load is running above what I can hold steady long-term. Can we look at my list together and cut or delay two items?',
    twoWeekExperiment:
      'Track your energy at 4pm each day for two weeks alongside your top three activities, then trim one recurring drain from week two.',
  },
  exploration: {
    id: 'exploration',
    sdtLens: 'autonomy',
    whenFed:
      'You have space to poke at open-ended questions, try rough prototypes, and follow a hunch before anyone demands a full business case.',
    whenStarved:
      'Every hour is pre-assigned to narrow tickets with zero breathing room to investigate better ways of doing things.',
    managerAsk:
      'Can I spend Friday afternoons for the next two weeks exploring a rough prototype for a problem we haven’t scoped yet?',
    twoWeekExperiment:
      'Set aside two hours this fortnight to test an unapproved idea on paper or in a sandbox and share a 5-minute walkthrough of what you found.',
  },
  curiosity: {
    id: 'curiosity',
    sdtLens: 'competence',
    whenFed:
      'People welcome "why do we do it this way?" questions, and you get to dig into how systems, customers, or markets really work.',
    whenStarved:
      'Questions get brushed off with "that is just how it is done here," and you are expected to stay strictly inside your narrow lane.',
    managerAsk:
      'Could I sit in on a planning review for an adjacent team this month just to understand how our pieces connect?',
    twoWeekExperiment:
      'Pick one part of the business you barely understand and interview two teammates who run it, writing down three surprises you learned.',
  },

  // 3. The Nature of the Job
  collaboration: {
    id: 'collaboration',
    sdtLens: 'relatedness',
    whenFed:
      'You are actively jamming with sharp teammates on a shared problem where the result is clearly better than what any one person could build solo.',
    whenStarved:
      'Everyone works in isolated silos and only hands work over the wall at the end, or meetings are just round-robin status updates.',
    managerAsk:
      'Instead of splitting this project into separate solo tracks, can I pair with someone from another function for the first week?',
    twoWeekExperiment:
      'Replace two status meetings with live 30-minute working sessions where you solve a concrete piece of the work together.',
  },
  autonomy: {
    id: 'autonomy',
    sdtLens: 'autonomy',
    whenFed:
      'You and your manager agree on the outcome and guardrails up front, and then you own the path to get there without constant check-ins.',
    whenStarved:
      'Someone hovers over your drafts, asks for daily play-by-play updates, or reverses your calls on minor details.',
    managerAsk:
      'On this upcoming deliverable, can we align on what good looks like and two check-in dates, and let me run the middle on my own?',
    twoWeekExperiment:
      'Propose a short decision brief before your manager asks: state the goal, your planned approach, and where you will loop them in.',
  },
  variety: {
    id: 'variety',
    sdtLens: 'autonomy',
    whenFed:
      'Your week mixes different kinds of work (say, deep building, customer talks, and quick problem-solving) so no two days blur together.',
    whenStarved:
      'You are grinding through the same repetitive workflow all day long and watching the clock by Tuesday afternoon.',
    managerAsk:
      'Could I swap one recurring maintenance task for a small cross-team project so my week has a healthier mix?',
    twoWeekExperiment:
      'Add one different type of task to your calendar twice in the next two weeks (shadowing a call, reviewing a design, or fixing a small nagging bug).',
  },
  excellence: {
    id: 'excellence',
    sdtLens: 'competence',
    whenFed:
      'The team has high standards, protects time to polish what matters, and takes quiet pride in shipping work that holds up under scrutiny.',
    whenStarved:
      'You are pressured to push out half-baked work just to check a box, and sloppy shortcuts never get cleaned up.',
    managerAsk:
      'For our top priority this sprint, can we narrow the scope slightly so we can ship something we are genuinely proud of?',
    twoWeekExperiment:
      'Pick one visible deliverable in the next two weeks and give yourself an extra 90 minutes to refine the details before sending it out.',
  },
  achievement: {
    id: 'achievement',
    sdtLens: 'competence',
    whenFed:
      'You have crisp targets, you can see the scoreboard moving because of your effort, and you get the satisfaction of crossing clear finish lines.',
    whenStarved:
      'Goals stay fuzzy, projects drag on for months without shipping, or the goalposts move right before you get there.',
    managerAsk:
      'What are the two concrete wins that would make this month a clear success for me?',
    twoWeekExperiment:
      'Break one sprawling project into a visible milestone you can completely finish and ship within 14 days.',
  },
  impact: {
    id: 'impact',
    sdtLens: 'competence',
    whenFed:
      'Your work moves a number or solves a problem that clearly matters to the business or customers, and you can point to the before and after.',
    whenStarved:
      'Your best work sits in a folder nobody reads, gets deprioritized mid-stream, or barely dents the bigger problem.',
    managerAsk:
      'Looking at my current list, which single item matters most to our goals this quarter, and what can I drop to double down on it?',
    twoWeekExperiment:
      'Cut or delegate your lowest-value recurring task for two weeks and spend those exact hours on the highest-stakes problem on your plate.',
  },
  creativity: {
    id: 'creativity',
    sdtLens: 'autonomy',
    whenFed:
      'You get to invent original approaches, combine ideas from outside your field, and shape work that carries your own imprint.',
    whenStarved:
      'You are mostly filling in templates, following strict scripts, or executing somebody else’s exact specs with no room to improvise.',
    managerAsk:
      'Instead of giving me the full solution next time, can you give me the constraint and problem and let me bring back two fresh options?',
    twoWeekExperiment:
      'Before defaulting to the standard template on your next task, spend 30 minutes sketching three completely different ways to solve it.',
  },
  innovation: {
    id: 'innovation',
    sdtLens: 'competence',
    whenFed:
      'You get to build new workflows, products, or tools that didn’t exist before, rather than just maintaining legacy systems.',
    whenStarved:
      'Most of your week goes to keeping old machinery patched together while new ideas stay stuck in backlog purgatory.',
    managerAsk:
      'Can I propose a small pilot to replace one clunky manual process our team loses hours to every week?',
    twoWeekExperiment:
      'Build a rough working version of one workflow improvement (an automation, template, or tool tweak) and test it with two teammates inside 14 days.',
  },
  challenge: {
    id: 'challenge',
    sdtLens: 'competence',
    whenFed:
      'The problems in front of you make you think hard, require you to stretch slightly past what feels comfortable, and keep you absorbed.',
    whenStarved:
      'You are coasting on muscle memory, bored in meetings, and finishing tasks without ever hitting flow.',
    managerAsk:
      'What is the thorniest unresolved problem on our team right now that I could take a swing at?',
    twoWeekExperiment:
      'Volunteer to untangle one messy issue everyone else has been avoiding, and time-box 14 days to bring back a clear diagnosis and plan.',
  },
  competition: {
    id: 'competition',
    sdtLens: 'competence',
    whenFed:
      'There is a clear benchmark, friendly rivalry, or market race that gives your week energy and makes winning feel unmistakable.',
    whenStarved:
      'Nobody keeps score, top effort gets the same outcome as coasting, and there is no sense of playing to win.',
    managerAsk:
      'Can we set a clear benchmark or stretch target for this project so I know what top-tier performance looks like?',
    twoWeekExperiment:
      'Pick one metric you directly influence, set a personal 14-day best to beat, and track your score daily on a sticky note.',
  },

  // 4. Broader Work Culture
  culture: {
    id: 'culture',
    sdtLens: 'relatedness',
    whenFed:
      'The everyday habits on your team (how people talk in Slack, handle mistakes, and celebrate wins) match the kind of workplace you want to spend your days in.',
    whenStarved:
      'You feel drained just absorbing the mood in the room, or the written company values clash with how people treat each other under pressure.',
    managerAsk:
      'Could we spend 15 minutes at our next retro agreeing on two team norms we want to protect when things get busy?',
    twoWeekExperiment:
      'Model one small cultural habit you wish your team had (such as writing crisp async recaps or praising helpful pushback) consistently for 14 days.',
  },
  'feeling-empowered': {
    id: 'feeling-empowered',
    sdtLens: 'autonomy',
    whenFed:
      'You have the authority, budget, or backing to make sensible calls on the spot without waiting on three layers of sign-off.',
    whenStarved:
      'You carry responsibility for the outcome, yet every small step requires chasing approvals from people far from the details.',
    managerAsk:
      'Can we write down which decisions I can make on my own, which ones I should flag after the fact, and which ones need your sign-off first?',
    twoWeekExperiment:
      'On your next three routine decisions, send a short "Here is what I plan to do by Thursday unless you see a red flag" note instead of asking open permission.',
  },
  leadership: {
    id: 'leadership',
    sdtLens: 'competence',
    whenFed:
      'You either work under clear, steady leaders you respect, or you have the chance to set direction and rally people around a shared goal yourself.',
    whenStarved:
      'Direction changes every week, nobody owns tough calls, or you feel ready to lead initiatives while staying stuck in a purely reactive seat.',
    managerAsk:
      'Could I take the lead on running our next cross-functional kickoff from prep through follow-up, and get your candid feedback afterward?',
    twoWeekExperiment:
      'Step up to organize one ambiguous initiative over the next two weeks: write the one-page plan, assign owners, and run the check-in.',
  },
  trust: {
    id: 'trust',
    sdtLens: 'relatedness',
    whenFed:
      'People assume good intent, follow through on what they say they will do, and let you own your work without second-guessing every move.',
    whenStarved:
      'You spend energy documenting everything defensively, watching your back in meetings, or wondering what is being said when you leave the room.',
    managerAsk:
      'Is there anything about how I communicate progress right now that makes it harder for you to trust that things are on track?',
    twoWeekExperiment:
      'Pick one colleague where trust feels thin, over-communicate your commitments for two weeks, and deliver every single one early.',
  },
  diversity: {
    id: 'diversity',
    sdtLens: 'relatedness',
    whenFed:
      'You work alongside people with genuinely different backgrounds, disciplines, and ways of thinking, and that mix makes the team’s decisions sharper.',
    whenStarved:
      'Everyone on the team comes from the same mold, shares the same blind spots, and nods along to the same assumptions.',
    managerAsk:
      'When we review this project or open our next role, how can we bring in perspectives from outside our usual circle?',
    twoWeekExperiment:
      'Ask two people from completely different functions or backgrounds to critique an early draft of your work this fortnight.',
  },
  reputation: {
    id: 'reputation',
    sdtLens: 'competence',
    whenFed:
      'You are proud to tell friends where you work and what you built, and your name is tied to thoughtful, reliable work.',
    whenStarved:
      'You feel embarrassed defending the company’s product or behavior, or your contributions stay invisible behind a weak brand.',
    managerAsk:
      'Would you support me sharing one case study or lesson from our work externally, or presenting our results at an internal all-hands?',
    twoWeekExperiment:
      'Publish one crisp internal write-up or external post showing a concrete problem you solved, without hype.',
  },
  transparency: {
    id: 'transparency',
    sdtLens: 'relatedness',
    whenFed:
      'Context about strategy, finances, and why decisions changed is shared plainly, so you are never guessing what is happening behind closed doors.',
    whenStarved:
      'Important news leaks through rumors, leadership speaks in vague corporate lines, or you find out about big shifts last.',
    managerAsk:
      'When leadership makes a big call that affects our roadmap, can you share the constraints behind it so I can understand the why?',
    twoWeekExperiment:
      'Make your own work radically legible for 14 days: share your top three priorities and current blockers in a short Monday note.',
  },
  accountability: {
    id: 'accountability',
    sdtLens: 'competence',
    whenFed:
      'Commitments mean something: every project has a clear owner, missed dates get addressed directly, and everyone pulls their weight.',
    whenStarved:
      'Deadlines slip with zero follow-up, tasks fall between chairs, and reliable people quietly absorb the slack left by others.',
    managerAsk:
      'Can we make sure every action item leaving our weekly team meeting has one named owner and a clear date?',
    twoWeekExperiment:
      'End every meeting you lead over the next two weeks with a 2-minute recap of who owns what by when, posted in writing.',
  },
  loyalty: {
    id: 'loyalty',
    sdtLens: 'relatedness',
    whenFed:
      'The company and your teammates stand by people when things get bumpy, and long-term commitment feels mutual rather than one-sided.',
    whenStarved:
      'People are treated as disposable the moment a quarter dips, or teammates throw each other under the bus to protect themselves.',
    managerAsk:
      'When our team hits a rough patch, how do we make sure we have each other’s backs while still fixing the problem?',
    twoWeekExperiment:
      'Back up a teammate publicly when they take a reasonable swing that misses, and help them patch the gap.',
  },
  recognition: {
    id: 'recognition',
    sdtLens: 'competence',
    whenFed:
      'Strong work gets visible credit in the right rooms, leading to deeper trust, bigger scope, or fair promotion paths.',
    whenStarved:
      'You do the heavy lifting while louder colleagues or higher-ups take the spotlight, and performance reviews feel disconnected from your output.',
    managerAsk:
      'When our work gets presented to leadership next month, can I present the section I built directly?',
    twoWeekExperiment:
      'Start a simple weekly "wins log" listing three concrete outcomes you drove, and share the top one cleanly in your team update.',
  },

  // 5. Working Conditions
  compensation: {
    id: 'compensation',
    sdtLens: 'competence',
    whenFed:
      'Your pay feels fair for the market and the load you carry, so money stops being a constant source of quiet resentment.',
    whenStarved:
      'You feel underpaid relative to your scope or peers, and every extra ask triggers a mental calculation of what you are making.',
    managerAsk:
      'Can we walk through the exact criteria and timeline for my next pay band or raise so I know what moves the needle?',
    twoWeekExperiment:
      'Gather three fresh market data points for your exact role and list your top five measurable outcomes from the last year in one private doc.',
  },
  flexibility: {
    id: 'flexibility',
    sdtLens: 'autonomy',
    whenFed:
      'You can step out for a doctor appointment, school pickup, or mid-day run and finish your work when it fits best without drama.',
    whenStarved:
      'Rigid seat-time rules force you to burn PTO for a one-hour errand, or remote work gets treated with suspicion.',
    managerAsk:
      'Could we test shifting two hours of my Tuesday or Thursday schedule for the next two weeks as long as I keep our shared meetings covered?',
    twoWeekExperiment:
      'Use one flexible work block each week (starting earlier or taking a midday break) while proactively communicating your availability to your team.',
  },
  stability: {
    id: 'stability',
    sdtLens: 'competence',
    whenFed:
      'Priorities hold steady long enough to finish what you start, and the business feels grounded rather than lurching from pivot to pivot.',
    whenStarved:
      'Reorgs, sudden strategy flips, or constant fire drills keep resetting your progress to zero every few weeks.',
    managerAsk:
      'Can we lock our team’s top three priorities for the next two weeks and park any new requests in a triage queue until Monday?',
    twoWeekExperiment:
      'Create a small buffer routine of your own: keep a written "not this week" list and check with your manager before letting urgent work bump planned work.',
  },
  'company-mission': {
    id: 'company-mission',
    sdtLens: 'relatedness',
    whenFed:
      'You genuinely care about what the company is trying to build in the world, and you want to see it succeed beyond your own paycheck.',
    whenStarved:
      'You find yourself indifferent to the company’s product or slightly uncomfortable explaining what the business makes.',
    managerAsk:
      'Can you connect me to the part of the roadmap that sits closest to the core mission I joined the company for?',
    twoWeekExperiment:
      'Spend 45 minutes reading recent customer stories or product feedback and write down honestly whether the mission still pulls you in.',
  },
  security: {
    id: 'security',
    sdtLens: 'autonomy',
    whenFed:
      'You feel confident about the company’s financial runway and your standing on the team, so low-grade job anxiety is not draining your focus.',
    whenStarved:
      'Rumor mills about layoffs, vague performance feedback, or shaky business fundamentals keep you mentally updating your resume.',
    managerAsk:
      'Can you give me a plain, direct read on how my performance looks right now and where the business stands this quarter?',
    twoWeekExperiment:
      'Take one concrete step that increases your personal safety net (refresh your portfolio of work, build a 2-week budget check, or reconnect with two former colleagues).',
  },
  structure: {
    id: 'structure',
    sdtLens: 'competence',
    whenFed:
      'Roles, processes, and decision paths are clear enough that you spend your time doing the work instead of guessing who owns what.',
    whenStarved:
      'Everything is improvised at the last minute, expectations stay unspoken, and you waste hours untangling preventable chaos.',
    managerAsk:
      'Could we write a simple half-page RACI or workflow checklist for our recurring handoffs so things stop slipping?',
    twoWeekExperiment:
      'Build one lightweight checklist or weekly template for the messiest part of your own job and use it for 14 days.',
  },
  opportunity: {
    id: 'opportunity',
    sdtLens: 'competence',
    whenFed:
      'You can see realistic doors opening ahead of you (new scope, fresh skills, or a next role) if you keep delivering.',
    whenStarved:
      'The ceiling above your role feels bolted shut, and doing great work only earns you more of the exact same work.',
    managerAsk:
      'Looking 6 to 12 months ahead, what growth paths realistically exist on this team or elsewhere in the company?',
    twoWeekExperiment:
      'Have two 20-minute informational chats with people in adjacent roles inside your company to learn what those jobs feel like day to day.',
  },
  location: {
    id: 'location',
    sdtLens: 'autonomy',
    whenFed:
      'Your commute, workspace, or remote setup supports the life you want to live instead of eating two hours of your energy every day.',
    whenStarved:
      'A draining commute, noisy office, or lonely home desk wears you down before you even start your main work.',
    managerAsk:
      'Could we test one extra remote day (or one dedicated quiet office day) for the next two weeks to see how it affects my deep work?',
    twoWeekExperiment:
      'Change one physical detail of your workspace or commute routine for 14 days (better lighting, a library morning, or shifting commute hours) and notice your focus.',
  },
  benefits: {
    id: 'benefits',
    sdtLens: 'autonomy',
    whenFed:
      'Healthcare, leave, retirement match, or stipends quietly protect you and your family so practical life needs are covered.',
    whenStarved:
      'Surprise medical costs, weak time-off policies, or guilt around using PTO make the total package feel stingy.',
    managerAsk:
      'I want to make sure I am using our existing learning, wellness, or PTO benefits well this year. Are there any team norms I should keep in mind when booking time off?',
    twoWeekExperiment:
      'Review your full benefits handbook for 30 minutes and claim one underused benefit or put a full PTO day on the calendar.',
  },
  responsibility: {
    id: 'responsibility',
    sdtLens: 'competence',
    whenFed:
      'Something meaningful depends on you, people count on your judgment, and you carry clear ownership from start to finish.',
    whenStarved:
      'You are kept in a support-only role with small, low-stakes pieces and never trusted to carry the ball across the line.',
    managerAsk:
      'Is there one recurring area or deliverable I can fully own end-to-end starting this month, including reporting on the outcome?',
    twoWeekExperiment:
      'Pick one orphaned task your team needs done, claim full ownership of it for two weeks, and close the loop without needing reminders.',
  },
};

export function getDriverProfile(id: string, word?: string): DriverProfile {
  const found = DRIVER_PROFILES[id];
  if (found) return found;
  const label = word || id;
  return {
    id,
    sdtLens: 'autonomy',
    whenFed: `Your week includes clear room for ${label}, and the people around you treat it as part of doing the job well.`,
    whenStarved: `Weeks go by where ${label} gets pushed to the bottom of the list behind urgent requests.`,
    managerAsk: `I realized ${label} matters a lot to how well I work. Can we talk about one small way to make more room for it this month?`,
    twoWeekExperiment: `Pick one recurring moment in your week where ${label} usually gets squeezed out and run a small 14-day test to protect it.`,
  };
}

export const TENSION_PAIRS: TensionPair[] = [
  {
    id: 'stability-autonomy',
    cardIds: ['stability', 'autonomy'],
    title: 'Stability + Autonomy',
    friction:
      'You want steady ground and clear priorities, while also wanting wide room to choose how you do the work. Too much structure starts feeling like micromanagement, while too much looseness starts feeling chaotic.',
    question:
      'Which parts of your job need predictable guardrails (like goals and hours) so you can stay completely free inside the work itself?',
  },
  {
    id: 'stability-taking-risks',
    cardIds: ['stability', 'taking-risks'],
    title: 'Stability + Taking Risks',
    friction:
      'Part of you wants a reliable foundation and predictable income, while another part gets restless when nothing bold is on the table. Pure startup chaos drains you, and pure safe maintenance bores you.',
    question:
      'How can you keep your core role steady while carving out one small, bounded bet where failing won’t blow up your week?',
  },
  {
    id: 'impact-balance',
    cardIds: ['impact', 'balance'],
    title: 'Impact + Balance',
    friction:
      'High-impact roles often reward people who stay available late and say yes to everything, which collides straight into protecting your life outside work.',
    question:
      'What low-value meetings or tasks would you have to drop so you can drive big results inside normal working hours?',
  },
  {
    id: 'freedom-collaboration',
    cardIds: ['freedom', 'collaboration'],
    title: 'Freedom + Collaboration',
    friction:
      'You want control over your own schedule and head-down space, yet you also get energy from jamming closely with teammates. Sync schedules can start feeling like a leash.',
    question:
      'Can you group your collaborative hours into a tight daily window so the rest of your calendar stays completely open?',
  },
  {
    id: 'leadership-autonomy',
    cardIds: ['leadership', 'autonomy'],
    title: 'Leadership + Autonomy',
    friction:
      'Leading people or big initiatives means more coordination, context-sharing, and unblocking others, which directly eats into the solo autonomy you enjoy.',
    question:
      'Are you looking for people management, or for project and thought leadership where you set direction without living in back-to-back 1:1s?',
  },
  {
    id: 'learning-stability',
    cardIds: ['learning', 'stability'],
    title: 'Learning + Stability',
    friction:
      'Steep learning curves usually show up in messy, changing environments, whereas stable roles often repeat problems you already know how to solve.',
    question:
      'Where can you add a fresh stretch project inside a stable company before assuming you have to switch jobs to keep growing?',
  },
  {
    id: 'creativity-structure',
    cardIds: ['creativity', 'structure'],
    title: 'Creativity + Structure',
    friction:
      'You like clean processes and clear expectations, yet you also want room to invent and go off-script. Rigid scripts kill your energy, while zero process wastes your creative time on logistics.',
    question:
      'Where does tight structure free up your brain (like templates and handoffs) so your creative energy goes into the hard problem?',
  },
  {
    id: 'purpose-compensation',
    cardIds: ['purpose', 'compensation'],
    title: 'Purpose + Compensation',
    friction:
      'Some mission-heavy organizations underpay on the assumption that meaning is enough, while top-paying roles can leave you cold about what the company builds.',
    question:
      'What is your honest floor for pay, and what is your honest floor for meaning, so you don’t trade away one and resent it six months later?',
  },
  {
    id: 'excellence-sustainability',
    cardIds: ['excellence', 'sustainability'],
    title: 'Excellence + Sustainability',
    friction:
      'High standards can quietly turn into perfectionism and late nights when the scope is bigger than the calendar.',
    question:
      'On this week’s list, which one deliverable truly deserves 10/10 polish, and which three are completely fine at a clean 8/10?',
  },
  {
    id: 'transparency-loyalty',
    cardIds: ['transparency', 'loyalty'],
    title: 'Transparency + Loyalty',
    friction:
      'You value standing by your team and leaders, and you also hate feeling kept in the dark or asked to sugarcoat hard facts.',
    question:
      'How can you raise an honest concern privately with someone you are loyal to before resentment builds?',
  },
  {
    id: 'flexibility-community',
    cardIds: ['flexibility', 'community'],
    title: 'Flexibility + Community',
    friction:
      'Remote and flexible schedules protect your life, yet working async from separate rooms makes casual friendship and team warmth much harder to build.',
    question:
      'What small, intentional ritual (a quarterly meetup, a weekly pairing call, or one shared office day) keeps community alive without giving up daily flexibility?',
  },
  {
    id: 'achievement-mentorship',
    cardIds: ['achievement', 'mentorship'],
    title: 'Achievement + Mentorship',
    friction:
      'Hitting ambitious personal targets rewards speed, while mentoring someone properly takes patience and letting them learn slower than you could do it yourself.',
    question:
      'Does your manager explicitly count developing teammates as part of your goals, or are you squeezing mentorship into unpaid margins?',
  },
];
