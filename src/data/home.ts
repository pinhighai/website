// Homepage content. Edit copy here rather than in the page markup.

// The nine leaks: what goes wrong, what we'd put on it, and the number to track.
// The AI tools aren't live yet, so describe them as what they will do. `ready: true` marks what a club can buy now.
// The free audit covers the first three. The other six can't be seen from outside a club.
export const holes = [
  { title: 'Outing leads that go cold', body: 'A corporate outing inquiry sits in an inbox for three days. The company books the course down the road.', fix: 'Events and Outings Agent', how: 'Will have a quote from your rate card ready for your staff to approve in minutes, then send a few follow-ups if the organizer goes quiet.', metric: 'Time to first reply' },
  { title: 'The phone nobody answers', body: 'Calls after hours and during the lunch rush go to voicemail, and those golfers book somewhere else.', fix: 'Front Desk Agent', how: 'Will text back missed calls and answer common questions on your website, day and night. Booking requests go to your staff.', metric: 'Missed-call rate' },
  { title: 'Bookings lost to third parties', body: 'Golfers book through aggregators and you pay for your own customers.', fix: 'Website rebuild', ready: true, how: 'A fast site we design and build, with your own booking page one tap away on every screen.', metric: 'Direct booking share' },
];
export const recordHoles = [
  { title: 'Empty midweek tee times', body: 'Tuesday afternoon goes unsold while Saturday morning is oversubscribed.', fix: 'Tee Sheet Growth Engine', how: 'Will write slow-time offers based on your own open tee times, for golfers who have agreed to get them.', metric: 'Revenue per available tee time' },
  { title: 'Members drifting away', body: 'Rounds and dining drop for months before a resignation letter arrives, and nobody notices.', fix: 'Member Insights', how: 'Will score engagement for every member from the reports you already export, and flag the ones slipping while there is time to call.', metric: 'Members at risk' },
  { title: 'F&B minimums left on the table', body: 'Members fall short on minimums and the shortfall is caught at year end, if at all.', fix: 'Club Intelligence', how: 'Will bring tee sheet, POS, dining and dues together from the reports you already export, with minimums tracked all year.', metric: 'Members behind on their minimum' },
  { title: 'No-shows and late cancels', body: 'Prime slots are lost to no-shows, with no waitlist to fill them.', fix: 'Front Desk Agent', how: 'Will keep a waitlist for your staff, so there is someone to call when a time opens up.', metric: 'No-show rate' },
  { title: 'Membership leads with no follow-up', body: 'Prospects tour once, get one email and are never heard from again.', fix: 'Membership Pipeline', how: 'Will draft a reply to every inquiry, offer tour times and send a few follow-ups if they go quiet.', metric: 'Tours that become members' },
  { title: 'Staff hours lost to admin', body: 'Your GM spends days every month on reports, newsletters and the board packet.', fix: 'Club AI Office', how: 'Will draft newsletters, recaps and the monthly board packet, and check invoices, all for your staff to approve.', metric: 'Admin hours a month' },
];

// An example of a future day, labelled as an example on the page.
export const day = [
  { time: '6:05 am', ai: 'Would have the morning brief waiting: today’s events, new inquiries and what needs a person.', person: 'The GM is out on the course with the superintendent.' },
  { time: '11:40 am', ai: 'Would have a quote and three open dates for a 72-player outing ready to approve.', person: 'The events manager is walking a wedding couple through the room.' },
  { time: '2:15 pm', ai: 'Would show the pro shop who is waiting for a canceled 3:10 tee time.', person: 'The assistant pro is halfway through a junior clinic.' },
  { time: '9:42 pm', ai: 'Would text back a missed call and leave the Saturday tee time request for the pro shop.', person: 'Everyone has gone home.' },
];

// Leak calculator. The boxes start empty: count and value are only shown as faint
// examples until the visitor types their own.
// Each row is count × value × (perSeason ? weeks in season : 1).
export const calculator = {
  weeks: 34,
  recover: 15,
  hours: 15,
  types: [
    {
      id: 'public', label: 'Public course',
      rows: [
        { id: 'open', title: 'Unsold golfer spots', count: 150, countLabel: 'Spots a week', value: 48, valueLabel: 'Spend per golfer', perSeason: true },
        { id: 'noshow', title: 'No-shows and late cancels', count: 12, countLabel: 'Golfers a week', value: 48, valueLabel: 'Spend per golfer', perSeason: true },
        { id: 'outing', title: 'Outing inquiries that never booked', count: 14, countLabel: 'Inquiries a year', value: 5500, valueLabel: 'Typical outing', perSeason: false },
      ],
    },
    {
      id: 'private', label: 'Private club',
      rows: [
        { id: 'resign', title: 'Members who resign', count: 16, countLabel: 'Members a year', value: 9500, valueLabel: 'Annual dues', perSeason: false },
        { id: 'lead', title: 'Membership tours that went quiet', count: 12, countLabel: 'Prospects a year', value: 9500, valueLabel: 'First-year dues', perSeason: false },
        { id: 'event', title: 'Event inquiries that never booked', count: 18, countLabel: 'Inquiries a year', value: 7000, valueLabel: 'Typical event', perSeason: false },
      ],
    },
  ],
};

export const steps = [
  { title: 'Audit', body: 'We go through your website, booking, listings and outing inquiry path the way a golfer would, then walk you through what to fix first. Free.' },
  { title: 'Connect', body: 'We will check what your tee sheet, POS and club software let us connect to, and tell you before you spend anything. Nothing gets ripped out.' },
  { title: 'Turn on', body: 'We will set up each tool you choose with your policies, rates and voice, and test it with your staff before anything goes live.' },
  { title: 'Improve', body: 'Once a tool is live, we will sit down with your GM every month, review the scorecard and decide what to tune next.' },
];

// Everything after the audit is scoped with the club, so no list prices are shown.
// The page says so once, in the section intro.
export const audit = {
  body: 'We check your club the way a golfer would: on a phone, from the outside, using only what is public.',
  includes: ['Nine checks, scored 0 to 5', 'Your top five fixes, in order', 'A 20-minute call to walk through it', 'Yours to keep, with no obligation'],
};
export const next = [
  { interest: 'website', status: 'Available now', ready: true, title: 'Website rebuilds', body: 'We design and build it ourselves: quick on a phone, booking one tap away, and an outing form that asks the right questions. You are looking at one we built.', cta: 'Ask about a website' },
  { interest: 'ai', status: 'In development', ready: false, title: 'AI tools', body: 'Outing quotes, missed-call texts, member follow-up and office drafts. None is live at a club yet, and we will tell you honestly what is ready, what is close and what is not.', cta: 'Ask about the AI tools' },
];

export const faqs = [
  { q: 'Who else uses Pinhigh AI?', a: 'We are new, so we have no client list to show you yet. That is why we start with a free audit: you can judge the work before you pay for anything. Our first clubs will work directly with the three founders.' },
  { q: 'Which of these can we get today?', a: 'The free audit and website rebuilds. The AI tools described on this site are still being built and none is live at a club yet. We will tell you honestly what is ready, what is close and what is not before you commit to anything.' },
  { q: 'What does it cost?', a: 'The audit is free. Anything after that is scoped with you and put in writing before you agree to it, so there are no surprises.' },
  { q: 'Do we have to replace our tee sheet or club software?', a: 'No. We plan to work around the systems you already run. We check what each one allows us to connect to, and if something will not connect we tell you before you spend anything.' },
  { q: 'Will golfers know they are talking to AI?', a: 'Yes. Our chat and text tools will say so up front, and anyone who needs a person will be passed to your staff.' },
  { q: 'Is this meant to replace our staff?', a: 'No. It is meant to take the repetitive work so your people can spend their hours with members and golfers. You decide where the time goes.' },
  { q: 'Who owns our data?', a: 'You do. Member, tee sheet and sales data stays yours, and a written agreement covers how we protect it and what happens to it if you leave.' },
  { q: 'What do you need from us for the audit?', a: 'Very little. We work from what the public can see, so we do not need logins, member data or sales figures. We place test calls only if you say yes. When the report is ready, we ask for 20 minutes to walk you through it.' },
];
