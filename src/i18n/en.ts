export const en = {
  name: 'Samsul Alam Shafi',
  description:
    'Portfolio of Samsul Alam Shafi, a third-year MBBS student at Sir Salimullah Medical College, Dhaka.',
  photoAlt: 'Samsul Alam Shafi, wearing glasses and a navy blue suit',
  role: '3rd-year medical student at Sir Salimullah Medical College',
  location: 'Uttara, Dhaka',
  about:
    'Samsul Alam Shafi is a third-year MBBS student at Sir Salimullah Medical College. Becoming a doctor is his dream, and he is now working towards it. He lives in Uttara, Dhaka.',

  sections: {
    about: 'About',
    education: 'Education',
    achievements: 'Achievements',
    contact: 'Contact'
  },

  achievementGroups: {
    academic: { title: 'Academic', about: 'Results and awards from school and college.' },
    cultural: { title: 'Cultural', about: 'Acting, photography, reading, recitation, writing and speaking.' },
    olympiad: { title: 'Olympiad', about: 'National and regional contests in science, maths and medicine.' },
    coaching: { title: 'Coaching centers', about: 'Contests and tests held by coaching centers.' },
    research: { title: 'Research', about: 'Awards from undergraduate research.' },
    miscellaneous: { title: 'Miscellaneous', about: 'Other achievements.' }
  },
  viewMore: 'View {count} more',
  viewFewer: 'View fewer',

  skip: 'Skip to content',
  mainMenu: 'Main',
  menu: 'Menu',
  darkTheme: 'Dark theme',
  backToTop: 'Back to top',

  contact: {
    heading: 'Contact with Shafi',
    intro:
      'Would you like to ask Shafi about his studies or his olympiads, or invite him to an event or project? Write to him here, and leave your email so he can reply.',
    note: 'Shafi is still a student, so please see a doctor for medical advice.',
    email: 'Email',
    emailCopied: 'Email copied',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    yourName: 'Your name',
    yourEmail: 'Your email',
    message: 'Message',
    send: 'Send message',
    closed: 'The form is not open yet.',
    sending: 'Sending…',
    sent: 'Message sent. Thank you.',
    failed: "Your message wasn't sent. Check your connection and try again."
  },

  notFound: {
    title: 'Page not found',
    text: "This address doesn't match any page.",
    home: 'Go to the home page'
  }
};

/** Every language must have the same texts as English. */
export type Texts = typeof en;
