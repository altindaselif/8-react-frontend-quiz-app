import styles from "./ScorePage.module.css";
import data from "../data.json";

function ScorePage({ score, selectedQuiz, setActivePage, setSelectedQuiz, setScore }) {
  const totalQuestions = data.quizzes.find((quiz) => quiz.title === selectedQuiz).questions.length;

  function handlePlayAgain() {
    setActivePage("start");
    setSelectedQuiz(null);
    setScore(0);
  }

  return (
    <section className={styles.scorePage}>
      <section className="main-container">
        <div className={styles.outroContainer}>
          <h1 className={styles.outroHeading1}>Quiz completed</h1>
          <h1 className={styles.outroHeading2}>You scored...</h1>
        </div>
        <div className={styles.scoreContainer}>
          <div className={styles.scoreCardContainer}>
            <div className={styles.scoreSubjectContainer}>
              <div className={`${styles.scoreSubjectImgContainer} bg-${selectedQuiz.toLowerCase()}`}>
                <img
                  className={styles.scoreSubjectImg}
                  src={`./images/icon-${selectedQuiz.toLowerCase()}.svg`}
                  alt=""
                  aria-hidden="true"
                />
              </div>
              <p className={styles.scoreSubjectText}>{selectedQuiz}</p>
            </div>
            <p className={styles.scoreText}>{score}</p>
            <p className={styles.scoreTotal}>out of {totalQuestions}</p>
          </div>
          <button className={styles.playAgainButton} type="button" onClick={() => handlePlayAgain()}>
            Play Again
          </button>
        </div>
      </section>
    </section>
  );
}

export default ScorePage;
