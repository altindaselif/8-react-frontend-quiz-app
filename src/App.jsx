import styles from "./App.module.css";
import Header from "./components/Header";
import StartPage from "./components/StartPage";
import QuestionPage from "./components/QuestionPage";
import ScorePage from "./components/ScorePage";
import { useState, useEffect } from "react";

function App() {
  const [activePage, setActivePage] = useState("start");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [score, setScore] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
  }, [isDarkMode]);

  return (
    <main className={styles.mainAll}>
      <Header selectedQuiz={selectedQuiz} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      {activePage === "start" && <StartPage setActivePage={setActivePage} setSelectedQuiz={setSelectedQuiz} />}
      {activePage === "question" && (
        <QuestionPage selectedQuiz={selectedQuiz} setActivePage={setActivePage} setScore={setScore} />
      )}
      {activePage === "score" && (
        <ScorePage
          score={score}
          selectedQuiz={selectedQuiz}
          setActivePage={setActivePage}
          setSelectedQuiz={setSelectedQuiz}
          setScore={setScore}
        />
      )}
    </main>
  );
}

export default App;
