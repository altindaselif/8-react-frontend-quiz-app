import styles from "./Header.module.css";

function Header({ selectedQuiz, isDarkMode, setIsDarkMode }) {
  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerTitleContainer}>
        {selectedQuiz && (
          <div className={styles.headerSubjectContainer}>
            <div className={`${styles.headerSubjectImgContainer} bg-${selectedQuiz.toLowerCase()}`}>
              <img src={`./images/icon-${selectedQuiz.toLowerCase()}.svg`} alt="" className={styles.headerSubjectImg} />
            </div>
            <p className={styles.headerSubjectText}>{selectedQuiz}</p>
          </div>
        )}
      </div>
      <div className={styles.headerToggleContainer}>
        <img className={styles.toggleImg} src="./images/icon-sun-dark.svg" alt="" aria-hidden="true" />
        <label className={styles.toggleLabel}>
          <input
            className={styles.toggleCheckbox}
            type="checkbox"
            id="header-toggle-input"
            aria-label="Toggle Dark Mode"
            checked={isDarkMode}
            onChange={() => setIsDarkMode(!isDarkMode)}
          />
          <span className={styles.toggleSlider}></span>
        </label>
        <img className={styles.toggleImg} src="./images/icon-moon-dark.svg" alt="" aria-hidden="true" />
      </div>
    </header>
  );
}

export default Header;
