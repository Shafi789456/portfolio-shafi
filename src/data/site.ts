export const site = {
  name: 'Samsul Alam Shafi',
  description:
    'Portfolio of Samsul Alam Shafi, who is studying medicine at Sir Salimullah Medical College, Dhaka.'
};

/** The one list of sections: the navbar and the home page both read it. */
export const sections = [
  { id: 'about', title: 'About', placeholder: 'A short introduction is on its way.' },
  { id: 'education', title: 'Education', placeholder: 'School, college and medical college details will be listed here.' },
  { id: 'experience', title: 'Experience', placeholder: 'Clinical training and volunteering will be listed here.' },
  { id: 'research', title: 'Research', placeholder: 'Papers, posters and presentations will be listed here.' },
  { id: 'skills', title: 'Skills', placeholder: 'Skills, certificates and activities will be listed here.' },
  { id: 'contact', title: 'Contact', placeholder: 'Contact details will be added soon.' }
] as const;
