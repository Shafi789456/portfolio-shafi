export const site = {
  name: 'Samsul Alam Shafi',
  description:
    'Portfolio of Samsul Alam Shafi, a third-year MBBS student at Sir Salimullah Medical College, Dhaka.',
  about:
    'Samsul Alam Shafi is a third-year MBBS student at Sir Salimullah Medical College. Becoming a doctor is his dream, and he is now working towards it. He lives in Uttara, Dhaka.'
};

/** The one list of sections: the navbar shows the title, the page shows the heading if there is one. */
export const sections = [
  { id: 'about', title: 'About' },
  { id: 'education', title: 'Education' },
  { id: 'achievements', title: 'Achievements' },
  { id: 'contact', title: 'Contact', heading: 'Contact with Shafi' }
] as const;
