// Homepage content. Edit copy here rather than in the page markup.

// Hero dashboard card: sample numbers, labelled "illustrative" on the page.
export const sampleLeaks = [
  { label: 'Outing inquiries answered after 24 hours', value: '$61,000', pct: 100 },
  { label: 'Members trending toward resignation', value: '$52,500', pct: 86 },
  { label: 'Empty midweek tee times', value: '$43,200', pct: 71 },
  { label: 'After-hours calls sent to voicemail', value: '$27,600', pct: 45 },
];
export const sampleTotal = '$184,300';

export const holes = [
  { n: '01', title: 'The phone nobody answers', body: 'Calls after hours and during the lunch rush go to voicemail, and those golfers book somewhere else.', metric: 'Missed-call rate' },
  { n: '02', title: 'Empty midweek tee times', body: 'Tuesday afternoon goes unsold while Saturday morning is oversubscribed.', metric: 'RevPATT' },
  { n: '03', title: 'Outing leads that go cold', body: 'A corporate outing inquiry sits in an inbox for three days. The company books the course down the road.', metric: 'Speed to lead' },
  { n: '04', title: 'Members drifting away', body: 'Rounds and dining drop for months before a resignation letter arrives, and nobody notices.', metric: 'Resignation risk' },
  { n: '05', title: 'F&B minimums left on the table', body: 'Members fall short on minimums and the shortfall is caught at year end, if at all.', metric: 'Minimums pace' },
  { n: '06', title: 'No-shows and late cancels', body: 'Prime slots lost to no-shows with no waitlist or automatic backfill.', metric: 'No-show rate' },
  { n: '07', title: 'Membership leads with no follow-up', body: 'Prospects tour once, get one email and are never heard from again.', metric: 'Tour-to-join rate' },
  { n: '08', title: 'Bookings lost to third parties', body: 'Golfers book through aggregators and you pay for your own customers.', metric: 'Direct booking share' },
  { n: '09', title: 'Staff hours lost to admin', body: 'Your GM spends days every month on reports, newsletters and the board packet.', metric: 'Admin hours / month' },
];

export const platform = [
  {
    num: '01', name: 'Automate',
    items: [
      { title: 'Front Desk Agent', body: 'Answers every call and text, 24/7. Books, moves and cancels tee times right on your tee sheet.' },
      { title: 'Events and Outings Agent', body: 'Replies to outing, wedding and banquet inquiries in minutes, quotes from your rate card and follows up until the deposit lands.' },
      { title: 'Club AI Office', body: 'Newsletters, recaps, social posts, policy answers and invoice capture, drafted for your staff in seconds.' },
    ],
  },
  {
    num: '02', name: 'Measure',
    items: [
      { title: 'Club Intelligence', body: 'Tee sheet, POS, dining and dues in one live view. Revenue per tee time, per member and per round.' },
      { title: 'Member Insights', body: 'Engagement scores for every member and an early warning months before someone resigns.' },
      { title: 'Board Packet, automated', body: 'The monthly finance and operations report your board wants, written and charted for you.' },
    ],
  },
  {
    num: '03', name: 'Grow',
    items: [
      { title: 'Full website rebuild', body: 'A custom, fast club website designed and built by our team, with one-click booking, Google and Apple Maps booking, and readiness for AI search.' },
      { title: 'Tee Sheet Growth Engine', body: 'Campaigns triggered by your own tee sheet data, managed ads and slow-time fill offers.' },
      { title: 'Membership Pipeline', body: 'Every inquiry scored, answered and nurtured from first visit to signed application.' },
    ],
  },
];

export const metrics = [
  { code: 'REVPATT', name: 'Revenue per available tee time', body: 'Green fees, carts, shop and F&B divided by every slot on the sheet, booked or not.' },
  { code: 'MES', name: 'Member engagement score', body: 'Rounds, dining, events and guest play rolled into one score per member, tracked weekly.' },
  { code: 'RISK', name: 'Resignation risk', body: 'Members whose activity pattern looks like the ones who left, flagged while there is time to act.' },
  { code: 'S2L', name: 'Speed to lead', body: 'Minutes from an outing or membership inquiry to a real reply. The fastest club usually wins.' },
  { code: 'F&B/RD', name: 'F&B capture per round', body: 'How much of every round turns into food and beverage revenue, by day and daypart.' },
  { code: 'DBS', name: 'Direct booking share', body: 'The share of rounds booked through your own channels instead of third parties.' },
];

export const steps = [
  { code: '01 / Audit', title: 'Revenue leak audit', body: 'We test your phones, website, booking and listings, and score all nine holes. Free.' },
  { code: '02 / Connect', title: 'Plug into your stack', body: 'We connect to the tee sheet, POS and club software you already run.' },
  { code: '03 / Deploy', title: 'Turn on the agents', body: 'Trained on your policies, rates and voice, with your staff in the loop.' },
  { code: '04 / Improve', title: 'Monthly scorecard', body: 'Revenue recovered, hours saved and what we tune next, reviewed with your GM.' },
];

// Engagements are scoped after the free audit, so no list prices are shown yet.
export const pricing = {
  audit: {
    label: 'Revenue leak audit',
    price: 'Free',
    body: 'A 20-minute call and a written scorecard of all nine holes. You keep it whether you work with us or not.',
    includes: ['All nine leaks scored', 'Your top five fixes, ranked by revenue', 'No obligation'],
  },
  engagements: [
    { interest: 'public', title: 'Public and daily-fee courses', body: 'Front Desk Agent, Events and Outings Agent and a booking-first website. More rounds booked direct, more outings closed, no missed calls.', cta: 'Talk to us about your course' },
    { interest: 'private', title: 'Private clubs', body: 'Club Intelligence, Member Insights, the automated board packet and Club AI Office. Your GM gets hours back every week.', cta: 'Talk to us about your club' },
    { interest: 'website', title: 'Website rebuilds', body: 'Is your website older than your newest member? Designed and built in-house, on its own or with any plan.', cta: 'Get a website quote' },
  ],
};

export const integrations = ['Tee sheet', 'Golf + F&B POS', 'Club management', 'Accounting', 'Email + SMS', 'Google + Meta ads'];
