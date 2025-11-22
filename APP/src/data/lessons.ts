export type Exercise = {
  id: string;
  type: 'translate' | 'multiple_choice' | 'listen' | 'fill_blank';
  prompt: string;
  options?: string[];
  answer: string;
  audioUri?: string; // optional audio path
  difficulty?: number; // 1..5 for spaced repetition
};

export type Lesson = {
  id: string;
  title: string;
  description?: string;
  exercises: Exercise[];
};

import { v4 as uuidv4 } from 'uuid';

const lessons: Lesson[] = [
  {
    id: 'genesis-1',
    title: 'Genesis — Creation (Basics)',
    description: 'Intro to Genesis creation story — simple vocabulary & phrases.',
    exercises: [
      {
        id: uuidv4(),
        type: 'translate',
        prompt: 'In the beginning God created the heavens and the earth.',
        answer: 'In the beginning God created the heavens and the earth.',
        difficulty: 1
      },
      {
        id: uuidv4(),
        type: 'multiple_choice',
        prompt: 'Who created the heavens and the earth?',
        options: ['Moses', 'God', 'Noah', 'David'],
        answer: 'God',
        difficulty: 1
      }
    ]
  },
  {
    id: 'jesus-1',
    title: 'Jesus — Calling the Disciples',
    description: 'Phrases and vocabulary around calling disciples.',
    exercises: [
      {
        id: uuidv4(),
        type: 'fill_blank',
        prompt: 'Follow me, and I will make you fishers of ___.',
        answer: 'men',
        difficulty: 2
      }
    ]
  }
];

export default lessons;
