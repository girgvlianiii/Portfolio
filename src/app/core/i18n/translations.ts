export const translations = {
  en: {
    header: {
      portfolio: 'PERSONAL PORTFOLIO',
      developer: 'FRONTEND DEVELOPER',
      eyebrow: 'WELCOME TO MY LITTLE CORNER OF THE WEB',
      title: 'NOT HERE TO',
      titleAccent: 'BLEND IN',
      description: 'I design and build digital experiences, one line of code at a time.',
      explore: 'EXPLORE MY WORK',
      think: 'THINK',
      make: 'MAKE',
      repeat: 'REPEAT.',
      home: 'HOME',
      projects: 'PROJECTS',
      about: 'ABOUT',
      contact: 'CONTACT',
      scroll: 'SCROLL AROUND ↓',
      menu: 'MENU',
      close: 'CLOSE',
    },
  },

  ka: {
    header: {
      portfolio: 'პირადი პორტფოლიო',
      developer: 'ფრონტენდ დეველოპერი',
      eyebrow: 'კეთილი იყოს შენი მობრძანება ჩემს პატარა ციფრულ სამყაროში',
      title: 'აქ იმისთვის არ ვარ, რომ',
      titleAccent: 'სხვებს ვგავდე',
      description: 'იდეებიდან ციფრულ გამოცდილებებამდე — კოდის დახმარებით.',
      explore: 'ჩემი ნამუშევრები',
      think: 'იფიქრე',
      make: 'შექმენი',
      repeat: 'გაიმეორე.',
      home: 'მთავარი',
      projects: 'პროექტები',
      about: 'ჩემ შესახებ',
      contact: 'კონტაქტი',
      scroll: 'დაათვალიერე ↓',
      menu: 'მენიუ',
      close: 'დახურვა',
    },
  },
} as const;

export type Language = keyof typeof translations;
