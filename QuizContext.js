import React, { createContext, useState } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [paragraph, setParagraph] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const startQuiz = (inputParagraph, generatedQuestions) => {
    setParagraph(inputParagraph);
    setQuestions(generatedQuestions);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setIsQuizStarted(true);
    setIsQuizCompleted(false);
  };

  const answerQuestion = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setParagraph('');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setIsQuizStarted(false);
    setIsQuizCompleted(false);
  };

  const value = {
    paragraph,
    questions,
    currentQuestionIndex,
    answers,
    isQuizStarted,
    isQuizCompleted,
    startQuiz,
    answerQuestion,
    resetQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};
