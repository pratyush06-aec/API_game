<div align="center">
  <img src="assets/logo.png" alt="Liquid Trivia Logo" width="200" style="border-radius:24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
  <h1>Liquid Trivia</h1>
  <p>A mesmerizing, ultra-modern trivia game featuring liquid glass aesthetics and powered by the Open Trivia Database API.</p>
</div>

<br />

> [!NOTE]
> This project was spun up to demonstrate how to effectively incorporate external APIs into an interactive web application while setting a high standard for UI/UX visual execution.

## 🌟 Overview
Liquid Trivia is a 10-question dynamic quiz game structured purely on Vanilla Web Technologies (HTML, CSS, JS). By deliberately avoiding heavy frameworks, this application serves as an excellent reference point for developers seeking to understand naked DOM manipulation, un-abstructed Fetch API logic, and modern CSS texturing like "Glassmorphism" and complex keyframe animations.

### 🎮 Game Demo

<div align="center">
  <img src="assets/demo.webp" alt="Game Walkthrough Demo" width="600" style="border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
</div>

---

## 🏗️ System Architecture

The core of Liquid Trivia rests on a lightweight architecture to deliver state changes efficiently and maintain a clean separation of concerns.

```mermaid
graph TD;
    Client((User Browser)) -->|Interacts| DOM[DOM Interface];
    
    subscript_js[Game Engine script.js] 
    
    %% Core Interactions
    DOM -->|Triggers startGame| subscript_js;
    subscript_js -->|Updates View / Injects HTML| DOM;
    
    subscript_js -->|fetchQuestions Async Call| APINetwork((OpenTDB API));
    APINetwork -->|Returns JSON array| subscript_js;
    
    %% Game State Logic
    subscript_js -->|Validates Answer| State[State Management];
    State -->|Updates currentQuestionIndex| State;
    State -->|Updates score| State;
```

### Component Breakdown
1. **Presentation Layer (`index.html` & `styles.css`)**
   - Three distinct views pre-loaded in the DOM (`#start-screen`, `#game-screen`, `#result-screen`) layered onto a single Page layout. 
   - Uses CSS structural pseudo-classes and `.active` / `.hidden` classes to switch context without HTTP navigation.
   - Styling handled via CSS Custom Properties (`:root`) enabling smooth transitions, absolute positioning for animated blob background, and `backdrop-filter: blur()` calculations for the glass housing.
2. **Controller Logic (`script.js`)**
   - Acts as the single source of truth mapping event listeners from active UI elements to the game mechanics.
   - Decodes messy API strings (e.g. `&quot;`) by pipelining them through a temporary DOM element to ensure pure text output securely.
3. **Data Source (External API)**
   - Requests multiple-choice data from `https://opentdb.com/api.php` on the initiation of a match. Formats results by injecting the correct answer at a randomly mapped position along with incorrect answers.

---

## 💻 Getting Started for Developers

To run this application locally and begin expanding on it:

### Prerequisites
- Modern browser (supports `backdrop-filter` and Fetch API)
- Any basic HTTP server (e.g., `python -m http.server`, Live Server extension in VS Code). 

> [!WARNING]  
> If you load the `index.html` directly from your file system (e.g. `file:///C:/...`), be cautious. While the OpenTDB API utilizes CORS securely, utilizing a local server guarantees that fetch requests and module architectures behave as they would in production.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/pratyush06-aec/API_game.git
   ```
2. Navigate into the directory:
   ```bash
   cd API_game
   ```
3. Boot up a local server:
   ```bash
   python -m http.server 8000
   ```
4. Open `http://localhost:8000` in your browser.

## 🎨 Modifying The Theme
The "Liquid Glass" theme is isolated natively via CSS variables at the top of `styles.css`. Need a cyber-punk aesthetic instead or a clean light mode? Update these tokens:
```css
:root {
    --bg-dark: #0f172a;
    --text-primary: #f8fafc;
    --accent-1: #c084fc; /* Tweak these for the liquid blobs */
    /* ... */
}
```

## 🤝 Contribution Options
Want to expand the product? Try these modifications:
- Add a configuration menu (e.g. Difficulty: Easy/Hard, Categories).
- Retain scores across sessions using `localStorage`. 
- Hook into a leaderboard DB using Firebase/Supabase.
