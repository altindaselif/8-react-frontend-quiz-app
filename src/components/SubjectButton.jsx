import styles from "./SubjectButton.module.css";

function SubjectButton({ quizTitle, quizIcon, onStartQuiz }) {
  return (
    <button className={styles.subjectOptionButton} type="button" onClick={onStartQuiz}>
      <span className={`${styles.subjectOptionImg} bg-${quizTitle.toLowerCase()}`}>
        <img src={quizIcon} alt="" aria-hidden="true" />
      </span>
      <span className={styles.subjectOption}>{quizTitle}</span>
    </button>
  );
}

export default SubjectButton;
