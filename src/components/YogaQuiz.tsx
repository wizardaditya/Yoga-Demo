import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuizStore } from '../stores/quizStore';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

interface QuizResult {
  title: string;
  description: string;
  recommendedClass: string;
  classSlug: string;
}

// Sample quiz data - in a real app this would come from ../data/quiz
const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is your primary goal with yoga?',
    options: ['Flexibility & Strength', 'Stress Relief', 'Spiritual Growth', 'Physical Healing'],
  },
  {
    id: 2,
    question: 'How much experience do you have with yoga?',
    options: ['Complete Beginner', 'Some Classes Before', 'Regular Practice', 'Advanced'],
  },
  {
    id: 3,
    question: 'How much time can you dedicate weekly?',
    options: ['Less than 1 hour', '1-3 hours', '3-5 hours', 'More than 5 hours'],
  },
  {
    id: 4,
    question: 'What pace do you prefer?',
    options: ['Slow & Gentle', 'Moderate', 'Fast-paced', 'Varied'],
  },
];

const quizResults: Record<string, QuizResult> = {
  '0,0,0,0': {
    title: 'Restorative Yoga',
    description: 'Perfect for gentle healing and stress relief',
    recommendedClass: 'Restorative',
    classSlug: 'restorative',
  },
  '0,0,0,1': {
    title: 'Hatha Yoga',
    description: 'Balanced practice for flexibility and strength',
    recommendedClass: 'Hatha',
    classSlug: 'hatha',
  },
  '0,1,1,2': {
    title: 'Vinyasa Yoga',
    description: 'Dynamic flow for strength and cardiovascular benefits',
    recommendedClass: 'Vinyasa',
    classSlug: 'vinyasa',
  },
  '0,2,2,2': {
    title: 'Ashtanga Yoga',
    description: 'Structured practice for disciplined yogis',
    recommendedClass: 'Ashtanga',
    classSlug: 'ashtanga',
  },
  '1,0,0,0': {
    title: 'Yin Yoga',
    description: 'Slow, meditative practice for deep relaxation',
    recommendedClass: 'Yin',
    classSlug: 'yin',
  },
  '2,0,1,0': {
    title: 'Kundalini Yoga',
    description: 'Spiritual practice combining movement and meditation',
    recommendedClass: 'Kundalini',
    classSlug: 'kundalini',
  },
  '0,2,2,1': {
    title: 'Power Yoga',
    description: 'Athletic and challenging practice',
    recommendedClass: 'Power',
    classSlug: 'power',
  },
};

function getResultKey(answers: Record<number, string>): string {
  return Object.keys(answers)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map((key) => answers[parseInt(key)].split(' ')[0].charCodeAt(0) % 3)
    .join(',');
}

export default function YogaQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const { answers, setAnswer, reset } = useQuizStore();

  const isAnswered = answers[quizQuestions[currentQuestion].id] !== undefined;
  const progress = (Object.keys(answers).length / quizQuestions.length) * 100;

  const handleSelectOption = (option: string) => {
    setAnswer(quizQuestions[currentQuestion].id, option);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRetake = () => {
    reset();
    setCurrentQuestion(0);
    setShowResult(false);
  };

  const resultKey = getResultKey(answers);
  const result = quizResults[resultKey] || {
    title: 'Hatha Yoga',
    description: 'A balanced yoga practice for all levels',
    recommendedClass: 'Hatha',
    classSlug: 'hatha',
  };

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card-studio p-8"
      >
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-saffron rounded-full mx-auto flex items-center justify-center">
            <svg
              className="w-8 h-8 text-cream"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <div>
            <h3 className="font-display text-3xl font-bold text-text-dark mb-2">
              {result.title}
            </h3>
            <p className="font-body text-text-muted text-lg">
              {result.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to={`/classes/${result.classSlug}`}
              className="btn-primary py-3 font-body font-bold text-center"
            >
              Explore {result.recommendedClass} Classes
            </Link>
            <button
              onClick={handleRetake}
              className="btn-secondary py-3 font-body font-bold"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="card-studio p-8"
    >
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-body text-sm text-text-muted">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </span>
          <span className="font-body text-sm font-bold text-saffron">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-2 bg-border-default rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-saffron"
          />
        </div>
      </div>

      {/* Question */}
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="font-display text-2xl font-bold text-text-dark mb-8">
          {question.question}
        </h3>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelectOption(option)}
              className={`w-full px-6 py-4 rounded-lg font-body font-medium text-left transition-all ${
                answers[question.id] === option
                  ? 'bg-saffron text-cream'
                  : 'bg-cream-dark text-text-dark hover:bg-saffron-light border-2 border-transparent hover:border-saffron'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="flex-1 btn-secondary py-3 font-body font-bold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="flex-1 btn-primary py-3 font-body font-bold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next'}
        </button>
      </div>
    </motion.div>
  );
}
