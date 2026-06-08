import data from "../data.json";
import SubjectButton from "./SubjectButton";
import styles from "./StartPage.module.css";

function StartPage({ setActivePage, setSelectedQuiz }) {
  const quizzesData = data.quizzes;

  function handleStartQuiz(quizTitle) {
    setActivePage("question");
    setSelectedQuiz(quizTitle);
  }

  return (
    <section className={styles.startPage}>
      <section className="main-container">
        <div className={styles.introContainer}>
          <h1 className={styles.introHeading}>
            <span className={styles.introHeading1}>Welcome to the</span>
            <span className={styles.introHeading2}>Frontend Quiz!</span>
          </h1>
          <p className={styles.introInfo}>Pick a subject to get started</p>
        </div>
        <div className={styles.subjectContainer}>
          {quizzesData.map((quiz) => (
            <SubjectButton
              key={quiz.title}
              quizTitle={quiz.title}
              quizIcon={quiz.icon}
              onStartQuiz={() => handleStartQuiz(quiz.title)}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

export default StartPage;
