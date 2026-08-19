# DECISIONS.md — Written Technical Explanation

**Product Name:** PulseFit (Simple Minimalist Workout Planner — HTML + CSS + TypeScript)  
**Deliverable:** Part 2 Home Page & Written Explanation (1 Page Max)  

---

### 1. Why this technical strategy over the obvious alternative you rejected?

**Strategy Selected:** Pure Semantic HTML5, Modern CSS, and Strongly Typed TypeScript Client-Side Engine.  
**Obvious Alternative Rejected:** Heavy SPA Component Framework (React/Vue) or Server PDF Forms.  

**Technical Rationale:**  
For a simple fitness landing page, introducing heavy component framework bundles (or requiring visitors to download PDFs / fill out account registration forms) creates unnecessary runtime bloat, friction, and latency.

By building with **pure HTML5, CSS3, and TypeScript**:
1. All workout routines and METs calorie calculations run in micro-seconds with 100% type safety and 0 framework overhead.
2. The user experience is lightning fast, zero data privacy compromises, and works offline.

---

### 2. One trade-off you made under the time limit, and what you'd do with a real week.

**Time-Limit Trade-off:**  
Implemented the workout generator using a strongly typed local TypeScript constant matrix rather than fetching external exercise video streaming APIs.

**What I Would Do With a Real Week:**  
1. Add animated 3D exercise execution diagrams for each movement.
2. Build an integrated rest-timer audio chime for interval training.
3. Save daily workout completion streaks in local IndexedDB memory to give returning users a visual progress heatmap.

---

### 3. Where did you use AI tools, and what did you personally verify or change afterward?

**AI Assistance:**  
Utilized AI coding tools to accelerate HTML container structure and Tailwind CSS utility styling.

**Personal Verification & Manual Edits:**  
- **Enforced Honesty Constraint:** Manually removed all AI-suggested fake testimonials ("Lost 30lbs in 3 days!"), fake star ratings, and fake client logos. Replaced them with real fitness principles and METs calorie calculations.
- **Audited Mobile & Desktop Boundaries:** Rigorously tested layout mechanics at `390px` mobile and `1440px` desktop to guarantee zero horizontal scroll overflow and smooth mobile touch target padding.
- **Engineered TypeScript State Machine:** Wrote strict TypeScript interfaces (`ExerciseItem`, `GoalType`, `DurationType`) in `src/main.ts` for clean state handling, live calorie calculations, and checkbox progress tracking.
- **Implemented Bonus Easter Egg:** Added a global keyboard event listener for the classic **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) that unlocks a secret "Cheat Day Mode 🍕" modal.
