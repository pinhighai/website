// Homepage content. Edit copy here rather than in the page markup.

// The nine leaks: what goes wrong, what we'd put on it, and the number to track.
// The AI tools aren't live yet, so describe them as what they will do. Website rebuilds are available now.
export const holes = [
  { title: 'The phone nobody answers', body: 'Calls after hours and during the lunch rush go to voicemail, and those golfers book somewhere else.', fix: 'Front Desk Agent', how: 'Will answer calls and texts day and night, and book, move or cancel tee times where your tee sheet allows it.', metric: 'Missed-call rate' },
  { title: 'Empty midweek tee times', body: 'Tuesday afternoon goes unsold while Saturday morning is oversubscribed.', fix: 'Tee Sheet Growth Engine', how: 'Will send slow-time offers and run ads based on your own open tee times.', metric: 'Revenue per available tee time' },
  { title: 'Outing leads that go cold', body: 'A corporate outing inquiry sits in an inbox for three days. The company books the course down the road.', fix: 'Events and Outings Agent', how: 'Will reply in minutes, quote from your rate card and follow up until your staff confirm the date and collect the deposit.', metric: 'Time to first reply' },
  { title: 'Members drifting away', body: 'Rounds and dining drop for months before a resignation letter arrives, and nobody notices.', fix: 'Member Insights', how: 'Will score engagement for every member and flag the ones slipping while there is time to call.', metric: 'Members at risk' },
  { title: 'F&B minimums left on the table', body: 'Members fall short on minimums and the shortfall is caught at year end, if at all.', fix: 'Club Intelligence', how: 'Will put tee sheet, POS, dining and dues in one view, with minimums tracked all year.', metric: 'Minimums pace' },
  { title: 'No-shows and late cancels', body: 'Prime slots are lost to no-shows, with no waitlist to fill them.', fix: 'Front Desk Agent', how: 'Will confirm by text and offer canceled times to a waitlist.', metric: 'No-show rate' },
  { title: 'Membership leads with no follow-up', body: 'Prospects tour once, get one email and are never heard from again.', fix: 'Membership Pipeline', how: 'Will answer and nurture every inquiry from first visit to signed application.', metric: 'Tour-to-join rate' },
  { title: 'Bookings lost to third parties', body: 'Golfers book through aggregators and you pay for your own customers.', fix: 'Full website rebuild', how: 'A fast site we design and build, with a clear link to your booking page and strong map and search listings.', metric: 'Direct booking share' },
  { title: 'Staff hours lost to admin', body: 'Your GM spends days every month on reports, newsletters and the board packet.', fix: 'Club AI Office', how: 'Will draft newsletters, recaps, invoice entry and the monthly board packet for your staff to approve.', metric: 'Admin hours a month' },
];

// An example of a future day, labelled as an example on the page.
export const day = [
  { time: '6:05 am', ai: 'Would text the first eight groups about a 30-minute frost delay.', person: 'The pro is outside setting up the range.' },
  { time: '11:40 am', ai: 'Would answer an outing inquiry for 72 players with a quote and three open dates.', person: 'The events manager is walking a wedding couple through the room.' },
  { time: '2:15 pm', ai: 'Would offer a canceled 3:10 tee time to the waitlist.', person: 'The assistant pro is halfway through a junior clinic.' },
  { time: '5:30 pm', ai: 'Would finish a draft of the monthly board packet for review.', person: 'The GM is in the dining room, not the back office.' },
  { time: '9:42 pm', ai: 'Would pick up the shop phone and book Saturday morning.', person: 'Everyone has gone home.' },
];

// Leak calculator. Every starting number is an example that visitors replace.
// Each row is count × value × (perSeason ? weeks in season : 1).
export const calculator = {
  weeks: 34,
  recover: 15,
  hours: 25,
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
  { title: 'Audit', body: 'We test your phones, website, booking and listings, then score all nine holes. Free.' },
  { title: 'Connect', body: 'We will check what your tee sheet, POS and club software let us connect to, and tell you before you spend anything. Nothing gets ripped out.' },
  { title: 'Turn on', body: 'We will set up each tool you choose with your policies, rates and voice, test it with your staff, and give you a target date before you sign.' },
  { title: 'Improve', body: 'Once a tool is live, we will sit down with your GM every month, review the scorecard and decide what to tune next.' },
];

// Sample monthly scorecard, labelled as a sample on the page.
export const scorecard = {
  hours: [
    { label: 'Calls and tee time changes', value: 31 },
    { label: 'Board packet and reports', value: 14 },
    { label: 'Outing replies and follow-up', value: 9 },
    { label: 'Newsletters and social posts', value: 8 },
  ],
  numbers: [
    { label: 'Missed-call rate', before: '22%', after: '3%' },
    { label: 'First reply to an outing inquiry', before: '2 days', after: '6 min' },
    { label: 'Rounds booked direct', before: '54%', after: '63%' },
  ],
};

// Engagements are scoped after the free audit, so no list prices are shown yet.
export const pricing = {
  audit: {
    label: 'Revenue leak audit',
    price: 'Free',
    body: 'A 20-minute call and a written scorecard of all nine holes. You keep it whether you work with us or not.',
    includes: ['All nine leaks scored', 'Your top five fixes, ranked by revenue', 'No obligation'],
  },
  engagements: [
    { interest: 'public', title: 'Public and daily-fee courses', body: 'A new website you can start on now, with the Events and Outings Agent and Front Desk Agent to follow. All of it is aimed at more direct rounds and more outings closed.', cta: 'Talk to us about your course' },
    { interest: 'private', title: 'Private clubs', body: 'Member Insights, Club Intelligence and Club AI Office are in development, aimed at keeping members and freeing up your GM. The free audit shows which would matter most at your club.', cta: 'Talk to us about your club' },
    { interest: 'website', title: 'Website rebuilds', body: 'Available now. Is your website older than your newest member? We design and build it ourselves, on its own or as part of a plan.', cta: 'Get a website quote' },
  ],
};

export const faqs = [
  { q: 'Which of these can we get today?', a: 'The free audit and website rebuilds. The AI tools described on this site are still being built and none is live at a club yet. We will tell you where each one stands and give you a target date before you commit to anything.' },
  { q: 'Do we have to replace our tee sheet or club software?', a: 'No. We plan to work around the systems you already run. The audit checks what each one allows us to connect to, and if something will not connect we tell you before you spend anything.' },
  { q: 'Will golfers know they are talking to AI?', a: 'Yes. Our chat, phone and text tools will say so up front, and anyone who needs a person will be passed to your staff.' },
  { q: 'Is this meant to replace our staff?', a: 'No. It is meant to take the repetitive work so your people can spend their hours with members and golfers. You decide where the time goes.' },
  { q: 'Who owns our data?', a: 'You do. Member, tee sheet and sales data stays yours, and a written agreement covers how we protect it and what happens to it if you leave.' },
  { q: 'What do you need from us for the audit?', a: 'Twenty minutes with whoever runs the club. We do the rest from the outside, the way a golfer or a prospective member would see you.' },
];
