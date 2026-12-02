const placeholderCopy =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

export const portfolio = {
  identity: {
    name: 'Dustin Harbaugh',
    role: 'Full-Stack Software Engineer',
    email: 'me@dustinharbaugh.com',
    introduction: placeholderCopy,
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/Thee-Dust',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dustin-harbaugh/',
    },
  ],
  sections: {
    about: {
      eyebrow: 'About',
      title: 'Building useful software with care.',
      body: placeholderCopy,
    },
    work: {
      eyebrow: 'Selected work',
      title: 'PokeChaser',
      body: placeholderCopy,
      liveUrl: 'https://www.pokechaser.com/',
      frontendUrl: 'https://github.com/Thee-Dust/poke-chaser-react',
      backendUrl: 'https://github.com/Thee-Dust/poke-chaser-django',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional experience',
      body: placeholderCopy,
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Tools for the entire stack',
      body: placeholderCopy,
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s build something worthwhile.',
      body: placeholderCopy,
    },
  },
} as const
