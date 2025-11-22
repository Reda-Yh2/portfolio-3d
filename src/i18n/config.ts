import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        skills: 'Skills',
        diplomas: 'Diplomas',
        projects: 'Projects',
        about: 'About',
        contact: 'Contact',
      },
      hero: {
        greeting: 'Hi, I am',
        name: 'Reda Yahya',
        tagline: 'Full-Stack Developer & Creative Technologist',
        description: 'Building immersive digital experiences with cutting-edge technologies',
        viewWork: 'View My Work',
        contactMe: 'Contact Me',
      },
      skills: {
        title: 'Technical Skills',
        subtitle: 'Technologies I work with',
      },
      diplomas: {
        title: 'Education & Certifications',
        subtitle: 'My academic journey',
      },
      projects: {
        title: 'Featured Projects',
        subtitle: 'Showcasing my best work',
        show: 'Show',
        demo: 'Demo',
        close: 'Close',
      },
      about: {
        title: 'About Me',
        subtitle: 'Get to know me better',
        bio1: 'I am a passionate full-stack developer with expertise in building modern web and mobile applications. My journey in technology started with a curiosity about how things work, which evolved into a career creating innovative digital solutions.',
        bio2: 'I specialize in React, Java, Flutter, and modern web technologies. I love tackling complex problems and turning ideas into elegant, functional applications that users love.',
        bio3: 'When I\'m not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.',
      },
      contact: {
        title: 'Get In Touch',
        subtitle: 'Let\'s work together',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Failed to send message. Please try again.',
        namePlaceholder: 'Your name',
        emailPlaceholder: 'your.email@example.com',
        messagePlaceholder: 'Your message...',
      },
    },
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        skills: 'Compétences',
        diplomas: 'Diplômes',
        projects: 'Projets',
        about: 'À propos',
        contact: 'Contact',
      },
      hero: {
        greeting: 'Bonjour, je suis',
        name: 'Reda Yahya',
        tagline: 'Développeur Full-Stack & Technologue Créatif',
        description: 'Création d\'expériences numériques immersives avec des technologies de pointe',
        viewWork: 'Voir Mon Travail',
        contactMe: 'Me Contacter',
      },
      skills: {
        title: 'Compétences Techniques',
        subtitle: 'Technologies que j\'utilise',
      },
      diplomas: {
        title: 'Formation & Certifications',
        subtitle: 'Mon parcours académique',
      },
      projects: {
        title: 'Projets Phares',
        subtitle: 'Présentation de mes meilleurs travaux',
        show: 'Afficher',
        demo: 'Démo',
        close: 'Fermer',
      },
      about: {
        title: 'À Propos de Moi',
        subtitle: 'Apprenez à me connaître',
        bio1: 'Je suis un développeur full-stack passionné avec une expertise dans la création d\'applications web et mobiles modernes. Mon parcours dans la technologie a commencé par une curiosité sur le fonctionnement des choses, qui a évolué en une carrière créant des solutions numériques innovantes.',
        bio2: 'Je me spécialise dans React, Java, Flutter et les technologies web modernes. J\'adore relever des défis complexes et transformer des idées en applications élégantes et fonctionnelles que les utilisateurs adorent.',
        bio3: 'Quand je ne code pas, vous pouvez me trouver en train d\'explorer de nouvelles technologies, de contribuer à des projets open-source ou de partager mes connaissances avec la communauté des développeurs.',
      },
      contact: {
        title: 'Contactez-Moi',
        subtitle: 'Travaillons ensemble',
        name: 'Nom',
        email: 'Email',
        message: 'Message',
        send: 'Envoyer le Message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès!',
        error: 'Échec de l\'envoi du message. Veuillez réessayer.',
        namePlaceholder: 'Votre nom',
        emailPlaceholder: 'votre.email@exemple.com',
        messagePlaceholder: 'Votre message...',
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
