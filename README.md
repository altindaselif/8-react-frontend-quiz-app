# Frontend Quiz App 🧠

A multi-subject interactive quiz application built with **React 19 + Vite**. This project focuses on multi-step UI state management, dynamic theming, data-driven question flow and accessible form controls.

## 🚀 Overview

The goal was to build a complete quiz experience — subject selection, question-by-question progression with answer validation, a progress indicator and a final score screen — all without a router, using a simple page-state pattern instead.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/8-react-frontend-quiz-app/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/8-react-frontend-quiz-app)

## 💡 Key Features

- **📚 Four Quiz Subjects:** HTML, CSS, JavaScript and Accessibility — each with their own questions loaded from `data.json`.
- **✅ Answer Validation:** After submitting, the correct answer is highlighted in green, the wrong selection in red, and status icons appear on each option.
- **📊 Progress Bar:** A dynamic progress bar fills proportionally as the user advances through questions.
- **🎨 Dark Mode:** A toggle switch in the header switches between light and dark themes by adding a class to `document.body`, allowing global CSS variable overrides.
- **⚠️ Error Handling:** Attempting to submit without selecting an answer reveals an inline error message with an icon, which dismisses automatically on next selection.
- **♿ Accessibility:** `aria-hidden="true"` on all decorative images, `aria-label` on the dark mode toggle, and `disabled` state on answer buttons after submission to prevent re-selection.

## 🛠️ Technical Implementation

### 1. Page-State Navigation (No Router)

The app has three distinct views (Start, Question, Score) but doesn't require URL-based routing.

- **Solution:** A single `activePage` string in `App` (`"start"` / `"question"` / `"score"`) drives conditional rendering. Transitioning between views is a simple `setActivePage` call passed down as a prop. This avoids the overhead of a router for a self-contained, linear flow.

### 2. Submit Button with Multiple States

The submit button needs to serve three different actions — submit, advance to next question, and navigate to results — depending on where the user is in the flow.

- **Solution:** A `buttonText` variable is computed each render based on `isSubmitted` and whether the current question is the last one. A single `handleSubmit` function checks these conditions in order — guard for no selection, check if already submitted (advance or finish), otherwise evaluate the answer — keeping all question-flow logic in one place.

### 3. Answer Option State Styling

Each answer button needs to reflect up to four visual states simultaneously: default, selected, correct and incorrect — after submission.

- **Solution:** CSS Module class names are conditionally combined on the button using a template literal. The `correct` class is applied when `optionText === correctAnswer` and `isSubmitted` is true. The `incorrect` class is applied when the option is the selected wrong answer. Both status icons (correct/incorrect SVGs) are always in the DOM and shown or hidden via CSS based on the button's state class, avoiding conditional JSX for each icon.

### 4. Dark Mode via Body Class

Theme changes need to affect the entire application, including backgrounds and all components, without prop drilling the theme down to every leaf.

- **Solution:** A `useEffect` in `App` calls `document.body.classList.toggle("dark-mode", isDarkMode)` whenever the boolean flips. All dark-mode overrides are defined as CSS variable reassignments under the `.dark-mode` selector in `index.css`, so every component picks up the new values automatically.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🧰 Built With

- **React 19**
- **Vite**
- **CSS Modules**
- **JavaScript (ES6+)**

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)
