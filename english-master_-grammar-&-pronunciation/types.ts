export enum QuestionType {
  MCQ = 'MCQ',
  INPUT = 'INPUT'
}

export interface Question {
  id: string;
  number: number;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  section: string;
}

export interface LessonPoint {
  title: string;
  content: string[];
  examples: string[];
}

export interface LessonSection {
  id: string;
  title: string;
  points: LessonPoint[];
}