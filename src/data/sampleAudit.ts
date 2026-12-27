// The sample audit report shown at /sample-audit/ and previewed on the homepage.
// Sample Creek is made up. Never put a real club's findings here.
export const sample = {
  club: 'Sample Creek Golf Club',
  place: 'Sampletown, PA',
  points: 17, outOf: 40, percent: 43,
  summary: "Sample Creek has a complete Google listing and working online booking. The biggest gaps are the path to a tee time, which takes four taps and leaves the club's site, and outings, where organizers get a general contact form with no reply time.",
  // score: 0 (not present) to 5 (excellent). null means not tested, and is left out of the total.
  checks: [
    { name: 'Website on a phone', score: 3, found: 'Readable, but the booking button sits below two large photos, and the page is about 9 MB.', fix: 'Put a Book a Tee Time button on the first screen and compress the photos.' },
    { name: 'Path to a tee time', score: 2, found: 'Four taps from the homepage to open tee times. Booking leaves the club site and asks golfers to choose a category first.', fix: 'Use one clear button that opens the public tee sheet directly.' },
    { name: 'Outing inquiries', score: 1, found: 'The Outings page links to a general contact form with no date, group size, package details or reply time.', fix: 'Add an outing form that asks for date and group size, with package basics and a clear reply time.' },
    { name: 'Google listing and reviews', score: 4, found: 'Rated 4.3 stars. Address, hours, website and booking link are all correct. Few reviews have a reply.', fix: 'Reply to new reviews every week, starting with the critical ones.' },
    { name: 'Missed and after-hours calls', score: null, found: 'Not tested, because we only place test calls when a club agrees. Phone numbers on the site are plain text.', fix: 'Make phone numbers tap-to-call, and consider a text back after a missed call.' },
    { name: 'Website chat', score: 0, found: 'No way to ask a question outside posted hours except the contact form.', fix: 'Add a chat that answers common questions and captures outing inquiries at any hour.' },
    { name: 'Direct or third-party booking', score: 3, found: 'The club links to its own tee sheet, but a third-party listing ranks above it in search results.', fix: 'Make the direct path the fastest way to a tee time, starting with the Google listing.' },
    { name: 'Email signup', score: 1, found: 'No newsletter signup. The contact form collects an address only from people who write in.', fix: 'Add a signup for season opening, league and outing news.' },
    { name: 'Social pages', score: 3, found: 'Facebook and Instagram are linked and active, but recent posts have no booking links.', fix: 'Post weekly and link posts to the booking page.' },
  ],
  fixes: [
    { title: 'Give outing organizers a real inquiry form', body: 'A short form with date and group size, plus an automatic confirmation, would keep them from moving on.' },
    { title: 'Shorten the booking path', body: 'One button that opens the public tee sheet replaces four taps and a category choice.' },
    { title: 'Put booking on the first phone screen', body: 'Move the button above the photos and compress the images so the page opens faster.' },
    { title: 'Catch the callers and visitors you miss', body: 'Tap-to-call numbers and a chat give golfers a way to reach the club when nobody can pick up.' },
    { title: 'Start an email list', body: 'A simple signup helps bring golfers back for the new season.' },
  ],
};
