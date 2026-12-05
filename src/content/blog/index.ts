import type { BlogPost } from '@/types'

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-a-mini-rocket-system',
    title: 'Conception et lancement d\'une mini-fusée : une aventure étudiante en 2021',
    date: '2022-06-05',
    description:
      'Retour sur un projet étudiant à l\'Université de Bordeaux : conception mécanique, fabrication, électronique embarquée et lancement d\'une mini-fusée à Tarbes',
    tags: ['3D', 'Raspberry pi', 'électronique', 'fabrication', 'laser'],
    category: 'Ingénierie',
    draft: false,
    readingTime: '11 min de lecture',
  },
  {
    slug: 'building-a-design-system',
    title: 'Construire un Design System de Zéro',
    date: '2024-11-05',
    description:
      'Un guide pratique pour créer un design system évolutif avec TypeScript et des tokens de design — des premiers principes à la production.',
    tags: ['design-systems', 'typescript', 'css', 'architecture'],
    category: 'Ingénierie',
    draft: false,
    readingTime: '7 min de lecture',
  },
  {
    slug: 'typescript-performance-patterns',
    title: 'Patterns de Performance TypeScript que j\'Utilise Chaque Jour',
    date: '2024-10-18',
    description:
      'Des patterns pratiques pour écrire du TypeScript à la fois type-safe et performant à l\'exécution — en se concentrant sur ce qui compte vraiment en production.',
    tags: ['typescript', 'performance', 'patterns', 'javascript'],
    category: 'TypeScript',
    draft: false,
    readingTime: '6 min de lecture',
  },
]
