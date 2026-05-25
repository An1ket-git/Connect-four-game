# Modern Accessible Connect-Four Game Clone

A fully responsive, highly performant, and production-grade implementation of a direct-click Connect-Four style game built with vanilla web technologies. This project was developed as a website cloning challenge, focusing heavily on modern semantic engineering, smooth micro-interactions, and comprehensive accessibility standard validation.

## 🔗 Project Resources
* **GitHub Repository:** [Paste your GitHub URL Here]
* **Video Walkthrough Link:** [Paste your Video Link Here]

---

## ✨ Features & Evaluation Criteria Fulfilled

### 1. Originality & Uniqueness in Implementation
* **Dynamic Canvas Confetti Storm:** Instead of standard browser alert popups, winning conditions trigger a custom high-performance HTML5 Canvas physics simulation.
* **Kinetic Micro-Animations:** Disc placements trigger custom, easing-based fluid bouncing drops (`@keyframes dropDisc`), creating tactile game-feel feedback.
* **Auto-Reset Optimization:** Automatically resets back to the baseline state exactly 3 seconds after a win or draw conclusion, maintaining seamless UX flow.

### 2. Code Quality & Best Practices
* **Encapsulated Scope:** Architecture uses a modular JavaScript Immediately Invoked Function Expression (IIFE) closure to prevent global window scope namespace pollution.
* **Unified Design Tokenization:** Colors, speeds, and typography configurations use CSS Native Variables (`:root`) for standardized maintenance.
* **Performant Event Delegation:** Centralized event listener bindings on the main matrix node grid intercept bubble streams dynamically, minimizing memory overhead.

### 3. Responsiveness & Accessibility (a11y)
* **True Fluid Grid Layout:** Avoids broken, pixel-locked widths. Uses CSS Grid `1fr` column fractions combined with modern fluid units (`clamp()`, `aspect-ratio: 1/1`), ensuring layouts dynamically scale from compact smartphones up to 4K monitors.
* **Screen Reader Interactivity:** Employs explicit structural ARIA roles (`role="grid"`, `role="gridcell"`) along with automated contextual updates (`aria-live="polite"`). Turn updates and placements are audibly dictated to assistive technologies.
* **Keyboard Navigation:** Leverages interactive HTML semantic `<button>` markup for game actions, equipped with prominent custom visual focus rings (`:focus-visible`) for smooth `Tab`-key navigation.

### 4. Proper Documentation
* Complete structural file architecture mapping and clear block-level inline documentation using **JSDoc** standard compliance patterns.

---

## 🛠️ Tech Stack & Architecture
* **Markup:** Semantic HTML5 Structure
* **Styling:** Fluid CSS3 Variable Engine (Flexbox / Grid Layouts)
* **Logic:** Vanilla ECMAScript 6 Functional Programming

---

## 📂 Project Architecture Mapping
```text
connect-four/
├── index.html   # Semantic DOM document frame with integrated ARIA attributes
├── style.css    # Responsive design token sheet containing keyframe visual layers
├── script.js    # Decoupled matrix state controller engine and canvas simulation layer
└── README.md    # Submission resource overview documentation
```

---

## 💻 Local Execution Instructions

Because this application relies strictly on clean, native web standards, it can be tested instantly without installing heavy server packages or dependencies.

1. Clone or download this project workspace directly onto your machine:
   ```bash
   git clone [Paste your GitHub URL Here]
   ```
2. Navigate into the source directory folder:
   ```bash
   cd connect-four-game
   ```
3. Open `index.html` directly in any modern browser interface (e.g., Google Chrome, Mozilla Firefox, or Microsoft Edge) or run it using a local utility like the VS Code *Live Server* extension.
