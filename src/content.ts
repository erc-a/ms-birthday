export const CONTENT = {
  name: 'Mayssy Adelia Melani Sitorus',
  intro: {
    headline: 'On the day the world got a little brighter...',
    caption: '...I just want to celebrate the masterpiece that is you.',
    startButton: 'Start Experience',
    musicSrc: '/audio/intro.mp3',
  },
  spiritual: {
    headline: 'Philippians 1:3',
    caption: '"I thank my God every time I remember you."\n\nYou are the most beautiful answer to a prayer I never knew I had. Having you in my life is a true testament to God\'s grace.',
    photoSrc: '/photos/sayang.jpg',
    photoAlt: 'A photo of us',
    musicSrc: '/audio/2.mp3',
  },
  stats: {
    headline: 'Our Personal Records',
    caption: '',
    musicSrc: '/audio/3.mp3',
    items: [
      { label: 'First Track Dropped', value: 'Feb 26, 2026', caption: 'The day our rhythm finally synced up.', suffix: '' },
      { label: 'Total Streaming Time', value: 63, caption: "1,512 hours of knowing you, and I'm still listening.", suffix: ' Days' },
      { label: 'On Repeat Forever', value: '1 Person', caption: "The only one who defines exactly what 'Home' feels like.", suffix: '' },
    ],
  },
  memories: {
    headline: 'The Photo Dump',
    caption: "Looking back at these captured moments, I realize how much brighter my life is with you. Here's to making a hundred more in your new age.",
    musicSrc: '/audio/4.mp3',
    cards: [
      {
        title: "Finding God's grace while standing by your side.",
        caption: 'Unforgettable.',
        photoSrc: '/photos/memory1.jpg',
      },
      {
        title: "The Day We Became 'Us'",
        caption: 'A perfect day.',
        photoSrc: '/photos/memory2.jpeg',
      },
      {
        title: 'Looking at this is my favorite hobby',
        caption: 'A Piece of Perfection.',
        photoSrc: '/photos/memory3.jpeg',
      },
    ],
  },
  message: {
    headline: 'A Message for You',
    musicSrc: '/audio/5.mp3',
    text: "I used to think home was a destination, but now I know it's simply wherever you are. You are the quiet sanctuary where my heart finally rests and the beautiful adventure that keeps me dreaming. In your arms, I’ve found the peace I never knew I was missing.",
  },
  prayer: {
    headline: 'A Prayer for Us',
    musicSrc: '/audio/6.mp3',
    caption:
      "As we celebrate your day, I also pray for 'us'. May the Lord be the center of our journey, weaving our hearts with cords that cannot be broken.\n\nMay He grant us the wisdom to love, the patience to understand, and the grace to grow together in His light, today and for all the years to come.",
  },
  blessing: {
    headline: 'Numbers 6:24-25',
    caption: '"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you."\n\nAs you turn a year older, my prayer is that you never lose your beautiful smile, and that God’s light always guides your path.',
    musicSrc: '/audio/6.5.mp3',
  },
  final: {
    headlinePrefix: 'Happy Birthday,',
    caption: 'To the girl who changed my world. I love you.',
    musicSrc: '/audio/7.mp3',
  },
  invitation: {
    headline: 'Will you go out with me today?',
    musicSrc: '/audio/8.mp3',
    details: [
      { label: 'Location', value: 'Photobooth' },
      { label: 'Time', value: 'Let\'s find out together' },
      { label: 'Outfit', value: 'Something Cute' },
      { label: 'Date', value: 'Today' }
    ],
    button: "Yes, let's go",
  },
} as const
