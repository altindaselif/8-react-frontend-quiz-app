import { useState } from "react";
import data from "../data.json";
import AnswerOption from "./AnswerOption";
import styles from "./QuestionPage.module.css";

function QuestionPage({ selectedQuiz, setActivePage, setScore }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showError, setShowError] = useState(false);

  const currentData = data.quizzes.find((quiz) => quiz.title === selectedQuiz).questions;
  const currentQuestion = currentData[currentQuestionIndex];

  const optionLetters = ["A", "B", "C", "D"];
  let buttonText = "Submit Answer";

  const progressValue = ((currentQuestionIndex + 1) / currentData.length) * 100;

  function handleSubmit() {
    if (!selectedAnswer) {
      setShowError(true);
      return;
    }

    if (isSubmitted) {
      if (currentQuestionIndex < currentData.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setIsSubmitted(false);
        setShowError(false);
      } else {
        setActivePage("score");
      }
      return;
    }

    if (selectedAnswer === currentQuestion.answer) {
      setScore((prevScore) => prevScore + 1);
    }
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    if (currentQuestionIndex === currentData.length - 1) {
      buttonText = "See Results";
    } else {
      buttonText = "Next Question";
    }
  }

  return (
    <section className={styles.questionPage}>
      <section className="main-container">
        <div className={styles.questionContainer}>
          <span className={styles.questionNumberSentence}>
            Question <span className={styles.questionNumber}>{currentQuestionIndex + 1}</span> of {currentData.length}
          </span>
          <p className={styles.questionText}>{currentQuestion.question}</p>
          <div className={styles.progressContainer}>
            <div className={styles.progressFill} style={{ width: `${progressValue}%` }}></div>
          </div>
        </div>

        <div className={styles.answerContainer}>
          <div className={styles.answerOptionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <AnswerOption
                key={index}
                optionLetter={optionLetters[index]}
                optionText={option}
                selectedAnswer={selectedAnswer}
                setSelectedAnswer={setSelectedAnswer}
                setShowError={setShowError}
                correctAnswer={currentQuestion.answer}
                isSubmitted={isSubmitted}
              />
            ))}
          </div>

          <button className={styles.submitButton} type="button" onClick={() => handleSubmit()}>
            {buttonText}
          </button>

          <div className={`${styles.errorMessageContainer} ${showError && styles.show}`}>
            <img className={styles.errorMessageIcon} src="./images/icon-error.svg" alt="" aria-hidden="true" />
            <p className={styles.errorMessageText}>Please select an answer</p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default QuestionPage;
