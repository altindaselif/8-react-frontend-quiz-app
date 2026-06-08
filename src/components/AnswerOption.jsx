import styles from "./AnswerOption.module.css";

function AnswerOption({
  optionLetter,
  optionText,
  selectedAnswer,
  setSelectedAnswer,
  setShowError,
  correctAnswer,
  isSubmitted,
}) {
  return (
    <button
      className={`${styles.answerOptionButton} ${selectedAnswer === optionText && styles.selected} ${isSubmitted && optionText === correctAnswer && styles.correct} ${isSubmitted && optionText === selectedAnswer && optionText !== correctAnswer && styles.incorrect} `}
      type="button"
      disabled={isSubmitted}
      onClick={() => {
        setSelectedAnswer(optionText);
        setShowError(false);
      }}
    >
      <span className={styles.answerOption}>{optionLetter}</span>
      <span className={styles.answerText}>{optionText}</span>

      <img
        src="./images/icon-correct.svg"
        className={`${styles.statusIcon} ${styles.correctIcon}`}
        alt=""
        aria-hidden="true"
      />
      <img
        src="./images/icon-incorrect.svg"
        className={`${styles.statusIcon} ${styles.incorrectIcon}`}
        alt=""
        aria-hidden="true"
      />
    </button>
  );
}

export default AnswerOption;
