// Content for the "About the artist" page.
//
// How to fill it in:
// - Replace anything in [square brackets] with your own words. Text that is
//   still in brackets shows up highlighted yellow on the page so you can spot
//   what's left.
// - Leave a field empty ('' or []) to hide it.
// - Photo: put an image in public/about/ (for example public/about/me.jpg) and
//   set photo to 'about/me.jpg'. Until then a "your photo here" sleeve shows.
export const about = {
  // Big heading on the page.
  name: 'Randy',

  // One short line under your name.
  tagline: '[One line about you, e.g. "Software engineer who builds things after hours"]',

  photo: '', // e.g. 'about/me.jpg'
  photoAlt: '[Describe the photo, e.g. "Randy at their desk"]',

  // Little spec lines under the photo, like the specs on a record page.
  // Leave a value empty to hide that line.
  specs: [
    { label: 'Based in', value: '[City, or leave empty]' },
    { label: 'Day job', value: '[Your role]' },
    { label: 'Spinning since', value: '[Year you started coding]' },
  ],

  // Your bio. Each string is one paragraph.
  bio: [
    '[Start with who you are and what you do. Two or three sentences is plenty.]',
    '[Then what got you into tech, and what keeps you interested.]',
    '[Last, what this blog is for and what readers can expect to find on the wall.]',
  ],

  // "Now spinning": what you're working on or learning right now.
  nowSpinning: [
    { title: '[Project or topic]', note: '[One line on what it is or where it stands]' },
    { title: '[Something you are learning]', note: '[Why it interests you]' },
    { title: '[A side project]', note: '[One line about it]' },
  ],

  // "In heavy rotation": languages, tools and gear you use most.
  rotation: ['[Language]', '[Framework]', '[Tool]', '[Editor]', '[Hardware]'],
};
