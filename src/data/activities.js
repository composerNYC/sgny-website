// SGNY regular activities + per-session detail. Sourced from sgny.org.
// The Zoom link is SGNY's one master link (confirmed Nov 2026). The weekly email uses it too.
export const zoom = {
  url: 'https://us02web.zoom.us/j/81255349276?pwd=d0FyQWx0dDVCRDhZdGdha1o1RjJSUT09',
  id: '812 5534 9276',
  password: 'kardec',
  phone: '+1 (646) 558-8656',
};
export const location = '939 8th Avenue, Suite 409, New York, NY';

// Every session in the weekly schedule, with its own detail page (by slug).
// mode: 'in-person' | 'online' | 'hybrid'.  tags = quick badges shown in the grid.
export const sessions = [
  {
    slug: 'monday-counseling', day: 'Monday', time: '6:00 – 7:00 PM',
    name: 'Individual Spiritual Counseling', mode: 'in-person', tags: [],
    audience: 'Open to the public',
    format: 'A private, one-to-one conversation with a volunteer for anyone seeking a listening ear and spiritual orientation.',
    notes: [],
  },
  {
    slug: 'monday-fraternal-assistance', day: 'Monday', time: '7:00 – 8:00 PM',
    name: 'Public Meeting', mode: 'hybrid', tags: ['Passes: in-person only'],
    audience: 'Open to the public',
    format: 'A quick reading and comments from the book “Words of Eternal Life” by Francisco C. Xavier / Emmanuel, followed by passes (given in person only).',
    material: '“Words of Eternal Life,” from the spirit Emmanuel through the mediumship of Francisco C. Xavier.',
    notes: [
      'Please be prompt — doors close at 7:00 PM, or once we reach full capacity. Late arrivals cannot be admitted.',
      'At the end, we ask everyone to leave promptly and in silence so the Mediumship Meeting can begin undisturbed.',
    ],
  },
  {
    slug: 'monday-mediumship', day: 'Monday', time: '8:00 – 9:00 PM',
    name: 'Mediumship Meeting', mode: 'in-person', tags: ['Invitation only'],
    audience: 'Closed to the public',
    format: 'The mediumistic work of the group — fraternal assistance to errant spirits, carried out by prepared volunteers.',
    notes: ['This is a closed working session and is not open to visitors.'],
  },
  {
    slug: 'tuesday-prayer-group', day: 'Tuesday', time: '10:00 – 10:30 AM',
    name: 'Prayer Group', mode: 'online', tags: ['By appointment'],
    audience: 'By appointment only',
    format: 'A gathering for prayer, held online.',
    notes: ['To take part, please contact one of the coordinators of the Tuesday Study Group just before its meeting.'],
  },
  {
    slug: 'tuesday-study-group', day: 'Tuesday', time: '12:00 – 1:30 PM',
    name: 'Study Group', mode: 'online', tags: [],
    audience: 'Open to the public · no appointment needed',
    material: 'Reading and discussion of a Book on Spiritism.',
    objectives: 'Designed for those who want to learn the basics of Spiritism or consolidate what they already know, drawing on the core principles of the Spiritist Codification.',
    format: 'Reading and discussion of topics, with occasional lectures, followed by passes.',
    notes: [],
  },
  {
    slug: 'wednesday-book-club', day: 'Wednesday', time: '7:00 – 8:00 PM',
    name: 'Book Club', mode: 'online', tags: [],
    // A break: the note shows on the website until the "until" date (New York time), then disappears by itself.
    pause: { until: '2027-01-06', note: 'On a break. Back on Wednesday, January 6.' },
    audience: 'Open to the public · no appointment needed',
    material: '“Arduous Ascension” by Divaldo Franco and Victor Hugo (spirit). The book is available for purchase at SGNY.',
    format: 'Reading and discussion.',
    notes: [
      'Discussion is limited to the book currently adopted.',
      'No fraternal assistance or passes are provided.',
      'This activity is a reading group, not a Spiritist study.',
    ],
  },
  {
    slug: 'thursday-counseling', day: 'Thursday', time: '6:00 – 7:00 PM',
    name: 'Individual Spiritual Counseling', mode: 'in-person', tags: [],
    audience: 'Open to the public',
    format: 'A private, one-to-one conversation with a volunteer for anyone seeking a listening ear and spiritual orientation.',
    notes: [],
  },
  {
    slug: 'thursday-study-group', day: 'Thursday', time: '7:00 – 8:00 PM',
    name: 'Study Group', mode: 'hybrid', tags: ['Passes: in-person only'],
    audience: 'Open to the public',
    material: 'Study of Spiritism — “The Spirits’ Book” by Allan Kardec.',
    format: 'Reading and discussion of Spiritism, offered both in person and online, followed by passes (given in person only).',
    notes: [],
  },
  {
    slug: 'sunday-study-group-1', day: 'Sunday', time: '11:00 AM – 12:30 PM',
    name: 'Study Group: Sex and Destiny', mode: 'online', tags: ['1st Sunday only'],
    // A one-time change: the note shows until the "until" date (New York time), then disappears by itself.
    change: { until: '2027-02-01', note: 'In January: Sunday, January 10.' },
    audience: 'Open to the public',
    material: '“Sex and Destiny,” from the spirit André Luiz through the mediumship of Francisco C. Xavier.',
    format: 'Reading and discussion of Spiritism, held online.',
    notes: ['Held on the first Sunday of each month.'],
  },
  {
    slug: 'sunday-study-group-2', day: 'Sunday', time: '11:00 AM – 12:30 PM',
    name: 'Study Group: The Gospel According to Spiritism', mode: 'online', tags: ['2nd Sunday only'],
    change: { until: '2027-02-01', note: 'In January: Sunday, January 17.' },
    audience: 'Open to the public',
    material: '“The Gospel According to Spiritism” by Allan Kardec.',
    format: 'Reading and discussion of Spiritism, held online.',
    notes: ['Held on the second Sunday of each month.'],
  },
  {
    slug: 'sunday-study-group-3', day: 'Sunday', time: '11:00 AM – 12:30 PM',
    name: 'Study Group: The Mediums’ Book', mode: 'online', tags: ['3rd Sunday only'],
    change: { until: '2027-02-01', note: 'In January: Sunday, January 24.' },
    audience: 'Open to the public',
    material: '“The Mediums’ Book” by Allan Kardec.',
    format: 'Reading and discussion of Spiritism, held online.',
    notes: ['Held on the third Sunday of each month.'],
  },
  {
    slug: 'sunday-qa', day: 'Sunday', time: '11:00 AM – 12:30 PM',
    name: 'Questions & Answers', mode: 'online', tags: ['4th Sunday only'],
    change: { until: '2027-02-01', note: 'In January: Sunday, January 31.' },
    audience: 'Open to the public',
    format: 'An informal session, held online, where everyone is welcome to ask anything about Spiritism.',
    notes: ['Held on the fourth Sunday of each month.'],
  },
];

// The "what to expect" cards.
export const activities = [
  { name: 'Public Meeting', audience: 'Open to all', icon: '🤝',
    desc: 'A quick reading and comments from the book “Words of Eternal Life” by Francisco C. Xavier / Emmanuel, followed by passes (given in person only).' },
  { name: 'Study Group', audience: 'Open to all', icon: '📖',
    desc: 'Guided study of a Spiritist work, chapter by chapter — held Sunday, Tuesday, and Thursday.' },
  { name: 'Prayer Group', audience: 'By appointment', icon: '🕊️',
    desc: 'A gathering for prayer that prepares us for study and charity. Held online.' },
  { name: 'Questions & Answers', audience: 'Open to all', icon: '💬',
    desc: 'An informal session where everyone is welcome to ask anything about Spiritism. Online, 4th Sunday monthly.' },
  { name: 'Individual Spiritual Counseling', audience: 'Open to all', icon: '🌿',
    desc: 'A private, confidential conversation for anyone going through a difficult moment.' },
  { name: 'Book Club', audience: 'Open to all', icon: '📚',
    desc: 'A relaxed reading and discussion of a Spiritist book — currently “Arduous Ascension” by Divaldo Franco and Victor Hugo (spirit).' },
  { name: 'Mediumship Meeting', audience: 'Prepared workers', icon: '🔆',
    desc: 'The mediumistic work of the group, carried out by prepared volunteers. Closed to the public.' },
];

// A session on a break (pause) or with a one-time change gets a "notice" until that date (checked at build; the site rebuilds daily).
{
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // YYYY-MM-DD
  for (const s of sessions) {
    s.paused = Boolean(s.pause && today < s.pause.until);
    const live = [s.pause, s.change].filter((x) => x && today < x.until);
    s.notice = live.map((x) => x.note).join(' ');
  }
}

// Months whose Sunday order starts late (e.g. the 1st Sunday was a holiday closing): { 'YYYY-MM': weeks }.
// January 2027: SGNY reopened on Jan 4, so Jan 10 counts as the 1st Sunday, Jan 17 the 2nd, and so on.
export const sundayShift = { '2027-01': 1 };
// Which rotation slot (1-4) a Sunday falls in, after any shift; 0 or 5 means no regular session.
export const sundaySlot = (y, m, day) => Math.ceil(day / 7) - (sundayShift[`${y}-${String(m).padStart(2, '0')}`] || 0);

// Weekly schedule grouped by day (derived from sessions, order preserved).
export const schedule = (() => {
  const order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'];
  return order.map((day) => ({ day, sessions: sessions.filter((s) => s.day === day) }));
})();
