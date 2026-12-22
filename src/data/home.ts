// Homepage content. Edit copy here rather than in the page markup.

// The nine leaks: what goes wrong, what we put on it, and the number we track.
export const holes = [
  { title: 'The phone nobody answers', body: 'Calls after hours and during the lunch rush go to voicemail, and those golfers book somewhere else.', fix: 'Front Desk Agent', how: 'Answers calls and texts day and night, and books, moves or cancels tee times.', metric: 'Missed-call rate' },
  { title: 'Empty midweek tee times', body: 'Tuesday afternoon goes unsold while Saturday morning is oversubscribed.', fix: 'Tee Sheet Growth Engine', how: 'Sends slow-time offers and runs ads based on your own open tee times.', metric: 'Revenue per available tee time' },
  { title: 'Outing leads that go cold', body: 'A corporate outing inquiry sits in an inbox for three days. The company books the course down the road.', fix: 'Events and Outings Agent', how: 'Replies in minutes, quotes from your rate card and follows up until the deposit lands.', metric: 'Time to first reply' },
  { title: 'Members drifting away', body: 'Rounds and dining drop for months before a resignation letter arrives, and nobody notices.', fix: 'Member Insights', how: 'Scores engagement for every member and flags the ones slipping while there is time to call.', metric: 'Members at risk' },
  { title: 'F&B minimums left on the table', body: 'Members fall short on minimums and the shortfall is caught at year end, if at all.', fix: 'Club Intelligence', how: 'Puts tee sheet, POS, dining and dues in one view, with minimums tracked all year.', metric: 'Minimums pace' },
  { title: 'No-shows and late cancels', body: 'Prime slots are lost to no-shows, with no waitlist to fill them.', fix: 'Front Desk Agent', how: 'Confirms by text and offers canceled times to a waitlist.', metric: 'No-show rate' },
  { title: 'Membership leads with no follow-up', body: 'Prospects tour once, get one email and are never heard from again.', fix: 'Membership Pipeline', how: 'Answers and nurtures every inquiry from first visit to signed application.', metric: 'Tour-to-join rate' },
  { title: 'Bookings lost to third parties', body: 'Golfers book through aggregators and you pay for your own customers.', fix: 'Full website rebuild', how: 'A fast site we design and build, with one-click booking and strong map and search listings.', metric: 'Direct booking share' },
  { title: 'Staff hours lost to admin', body: 'Your GM spends days every month on reports, newsletters and the board packet.', fix: 'Club AI Office', how: 'Drafts newsletters, recaps, invoice entry and the monthly board packet for your staff to approve.', metric: 'Admin hours a month' },
];

// An example day, labelled as an example on the page.
export const day = [
  { time: '6:05 am', ai: 'Texts the first eight groups about a 30-minute frost delay.', person: 'The pro is outside setting up the range.' },
  { time: '11:40 am', ai: 'Answers an outing inquiry for 72 players with a quote and three open dates.', person: 'The events manager is walking a wedding couple through the room.' },
  { time: '2:15 pm', ai: 'Offers a canceled 3:10 tee time to the waitlist and fills it.', person: 'The assistant pro is halfway through a junior clinic.' },
  { time: '5:30 pm', ai: 'Finishes a draft of the monthly board packet for review.', person: 'The GM is in the dining room, not the back office.' },
  { time: '9:42 pm', ai: 'Picks up the shop phone and books Saturday morning.', person: 'Everyone has gone home.' },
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
  { title: 'Connect', body: 'We work with the tee sheet, POS and club software you already run. Nothing gets ripped out.' },
  { title: 'Turn on', body: 'We train each agent on your policies, rates and voice, and your staff stay in the loop.' },
  { title: 'Improve', body: 'Every month we sit down with your GM, review the scorecard and decide what to tune next.' },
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
    { interest: 'public', title: 'Public and daily-fee courses', body: 'Front Desk Agent, Events and Outings Agent and a booking-first website, aimed at more direct rounds and more outings closed.', cta: 'Talk to us about your course' },
    { interest: 'private', title: 'Private clubs', body: 'Club Intelligence, Member Insights, the automated board packet and Club AI Office, aimed at keeping members and freeing up your GM.', cta: 'Talk to us about your club' },
    { interest: 'website', title: 'Website rebuilds', body: 'Is your website older than your newest member? We design and build it ourselves, on its own or as part of a plan.', cta: 'Get a website quote' },
  ],
};

export const faqs = [
  { q: 'Do we have to replace our tee sheet or club software?', a: 'No. We work around the systems you already run. The audit checks what each one allows us to connect to, and if something will not connect we tell you before you spend anything.' },
  { q: 'Will golfers know they are talking to AI?', a: 'Yes. Our phone and text agents say so up front, and a caller who needs a person is passed to your staff.' },
  { q: 'Is this meant to replace our staff?', a: 'No. It takes the repetitive work so your people can spend their hours with members and golfers. You decide where the time goes.' },
  { q: 'Who owns our data?', a: 'You do. Member, tee sheet and sales data stays yours, and a written agreement covers how we protect it and what happens to it if you leave.' },
  { q: 'What do you need from us for the audit?', a: 'Twenty minutes with whoever runs the club. We do the rest from the outside, the way a golfer or a prospective member would see you.' },
];
