export interface QuizQuestion {
  question: string;
  answers: string[];
  correctAnswer: number;
}

export const questions: QuizQuestion[] = [
  {
    question: "¿Qué fue lo primero que me dijiste por Instagram?",
    answers: ["Hola guapo", "Hola", "Ey"],
    correctAnswer: 0,
  },
  {
    question: "¿Qué estabas viendo en ese momento?",
    answers: ["Betis", "NBA", "Boxeo"],
    correctAnswer: 1,
  },
  {
    question: "¿De qué animal me hablaste en nuestra primera conversación?",
    answers: ["Gallina", "Dinosaurio", "Unicornio"],
    correctAnswer: 1,
  },
];
