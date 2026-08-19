// Pure Plain JavaScript state engine for PulseFit
const WORKOUT_DATABASE = {
  muscle: {
    15: [
      { id: 1, name: 'Bodyweight Push-Ups', sets: '3 Sets x 12 Reps', rest: '45s rest', calories: 45, desc: 'Keep core tight and lower chest to floor.' },
      { id: 2, name: 'Bodyweight Squats', sets: '3 Sets x 15 Reps', rest: '45s rest', calories: 50, desc: 'Sit back into hips, keeping knees behind toes.' },
      { id: 3, name: 'Chair Dips (Triceps)', sets: '3 Sets x 10 Reps', rest: '45s rest', calories: 35, desc: 'Lower elbows to 90 degrees using a sturdy chair.' },
      { id: 4, name: 'Plank Hold', sets: '3 Sets x 30 Secs', rest: '30s rest', calories: 30, desc: 'Engage glutes and keep back flat.' }
    ],
    30: [
      { id: 1, name: 'Explosive Push-Ups', sets: '4 Sets x 12 Reps', rest: '60s rest', calories: 90, desc: 'Push off floor explosively at top of motion.' },
      { id: 2, name: 'Bulgarian Split Squats', sets: '4 Sets x 10 Reps/leg', rest: '60s rest', calories: 110, desc: 'Elevate back leg on couch or chair.' },
      { id: 3, name: 'Pike Push-Ups (Shoulders)', sets: '3 Sets x 10 Reps', rest: '45s rest', calories: 75, desc: 'Hinge at hips, targeting anterior deltoids.' },
      { id: 4, name: 'Walking Lunges', sets: '3 Sets x 16 Reps', rest: '45s rest', calories: 85, desc: 'Step forward under control, touching knee lightly.' }
    ],
    45: [
      { id: 1, name: 'Decline Push-Ups', sets: '4 Sets x 15 Reps', rest: '60s rest', calories: 130, desc: 'Feet elevated on chair for upper chest focus.' },
      { id: 2, name: 'Jump Squats', sets: '4 Sets x 15 Reps', rest: '60s rest', calories: 160, desc: 'Explode vertically off toes on each rep.' },
      { id: 3, name: 'Diamond Push-Ups', sets: '4 Sets x 12 Reps', rest: '45s rest', calories: 120, desc: 'Hands together in diamond shape for triceps.' },
      { id: 4, name: 'Hollow Body Hold', sets: '4 Sets x 45 Secs', rest: '45s rest', calories: 90, desc: 'Press lower back into floor with legs extended.' }
    ]
  },
  fatloss: {
    15: [
      { id: 1, name: 'Jumping Jacks', sets: '3 Sets x 45 Secs', rest: '15s rest', calories: 60, desc: 'Fast pace to elevate heart rate instantly.' },
      { id: 2, name: 'Mountain Climbers', sets: '3 Sets x 30 Secs', rest: '15s rest', calories: 55, desc: 'Drive knees toward chest continuously.' },
      { id: 3, name: 'High Knees', sets: '3 Sets x 30 Secs', rest: '15s rest', calories: 50, desc: 'Pump arms and raise knees to waist level.' },
      { id: 4, name: 'Burpees (No Pushup)', sets: '3 Sets x 10 Reps', rest: '30s rest', calories: 65, desc: 'Drop to plank and jump back up.' }
    ],
    30: [
      { id: 1, name: 'Full Burpees', sets: '4 Sets x 12 Reps', rest: '30s rest', calories: 140, desc: 'Chest to floor then explode into jump.' },
      { id: 2, name: 'Squat Jumps', sets: '4 Sets x 15 Reps', rest: '30s rest', calories: 130, desc: 'Continuous explosive squat jumps.' },
      { id: 3, name: 'Skater Jumps', sets: '4 Sets x 20 Reps', rest: '30s rest', calories: 110, desc: 'Leap laterally from foot to foot.' },
      { id: 4, name: 'Plank Jacks', sets: '4 Sets x 40 Secs', rest: '30s rest', calories: 95, desc: 'Jump feet out and in while holding plank.' }
    ],
    45: [
      { id: 1, name: 'HIIT Tabata Circuit', sets: '5 Sets x 60 Secs', rest: '20s rest', calories: 210, desc: 'Maximum effort sprint intervals.' },
      { id: 2, name: 'Tuck Jumps', sets: '4 Sets x 12 Reps', rest: '30s rest', calories: 180, desc: 'Pull knees to chest at apex of jump.' },
      { id: 3, name: 'Speed Mountain Climbers', sets: '4 Sets x 45 Secs', rest: '30s rest', calories: 160, desc: 'Rapid knee drives with core engaged.' },
      { id: 4, name: 'Shadow Boxing Combo', sets: '4 Sets x 60 Secs', rest: '30s rest', calories: 140, desc: 'Jab-cross-hook combination in stance.' }
    ]
  },
  endurance: {
    15: [
      { id: 1, name: 'Brisk Marching in Place', sets: '3 Sets x 2 Mins', rest: '30s rest', calories: 40, desc: 'Maintain steady rhythmic breathing.' },
      { id: 2, name: 'Bodyweight Step-Ups', sets: '3 Sets x 15 Reps/leg', rest: '30s rest', calories: 45, desc: 'Step onto a stair or sturdy platform.' },
      { id: 3, name: 'Side Leg Raises', sets: '3 Sets x 15 Reps/leg', rest: '30s rest', calories: 35, desc: 'Target gluteus medius for hip stability.' },
      { id: 4, name: 'Bird-Dog Hold', sets: '3 Sets x 10 Reps', rest: '30s rest', calories: 30, desc: 'Extend opposite arm and leg smoothly.' }
    ],
    30: [
      { id: 1, name: 'Aerobic Jump Rope', sets: '4 Sets x 3 Mins', rest: '45s rest', calories: 150, desc: 'Light double-foot bounce.' },
      { id: 2, name: 'Bodyweight Wall Sit', sets: '3 Sets x 60 Secs', rest: '45s rest', calories: 80, desc: 'Thighs parallel to ground, back flat on wall.' },
      { id: 3, name: 'In-Place Jogging', sets: '4 Sets x 2 Mins', rest: '30s rest', calories: 110, desc: 'Steady endurance pace.' },
      { id: 4, name: 'Superman Back Extension', sets: '3 Sets x 15 Reps', rest: '30s rest', calories: 60, desc: 'Lift chest and thighs off floor.' }
    ],
    45: [
      { id: 1, name: 'Endurance Circuit Sprint', sets: '5 Sets x 4 Mins', rest: '60s rest', calories: 240, desc: 'Sustained sub-maximal cardio rate.' },
      { id: 2, name: 'Walking Lunge Endurance', sets: '4 Sets x 30 Reps', rest: '45s rest', calories: 170, desc: 'Continuous forward walking lunges.' },
      { id: 3, name: 'Plank Endurance Hold', sets: '4 Sets x 90 Secs', rest: '45s rest', calories: 120, desc: 'Static isometric core endurance.' },
      { id: 4, name: 'Calf Raises', sets: '4 Sets x 25 Reps', rest: '30s rest', calories: 80, desc: 'Full range of motion on step edge.' }
    ]
  }
};

// Application State
let currentGoal = 'muscle';
let currentDuration = 15;
let completedIds = [];

// DOM Elements
const goalMuscleBtn = document.getElementById('goalMuscle');
const goalFatLossBtn = document.getElementById('goalFatLoss');
const goalEnduranceBtn = document.getElementById('goalEndurance');

const time15Btn = document.getElementById('time15');
const time30Btn = document.getElementById('time30');
const time45Btn = document.getElementById('time45');

const routineMetaTitle = document.getElementById('routineMetaTitle');
const calorieBurnTag = document.getElementById('calorieBurnTag');
const progressText = document.getElementById('progressText');
const progressBarInner = document.getElementById('progressBarInner');
const exerciseListContainer = document.getElementById('exerciseListContainer');
const resetProgressBtn = document.getElementById('resetProgressBtn');

const themeToggleBtn = document.getElementById('themeToggleBtn');
const decisionsModal = document.getElementById('decisionsModal');
const easterEggModal = document.getElementById('easterEggModal');

// Render Workout Routine
function renderWorkoutRoutine() {
  const exercises = WORKOUT_DATABASE[currentGoal][currentDuration];
  const totalCalories = exercises.reduce((acc, curr) => acc + curr.calories, 0);
  const completedCount = completedIds.length;
  const percent = Math.round((completedCount / exercises.length) * 100);

  // Update Header Info
  routineMetaTitle.textContent = `TARGET ROUTINE: ${currentGoal.toUpperCase()} (${currentDuration} MINS)`;
  calorieBurnTag.textContent = `🔥 Est. Burn: ~${totalCalories} kcal`;
  progressText.textContent = `Routine Progress: ${completedCount} / ${exercises.length} Completed (${percent}%)`;
  progressBarInner.style.width = `${percent}%`;

  // Render Exercise Cards
  exerciseListContainer.innerHTML = '';
  exercises.forEach((item) => {
    const isDone = completedIds.includes(item.id);

    const card = document.createElement('div');
    card.className = `pt-4 first:pt-0 flex items-start justify-between gap-4 cursor-pointer p-3 rounded-xl transition-all ${
      isDone ? 'bg-orange-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
    }`;

    card.innerHTML = `
      <div class="flex items-start gap-3">
        <input type="checkbox" ${isDone ? 'checked' : ''} class="mt-1 h-5 w-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500 cursor-pointer" />
        <div>
          <h4 class="text-sm font-bold ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'}">
            ${item.name}
          </h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            ${item.desc}
          </p>
        </div>
      </div>

      <div class="text-right text-xs font-mono shrink-0">
        <span class="font-bold text-slate-900 dark:text-slate-100 block">${item.sets}</span>
        <span class="text-slate-400 block text-[11px]">${item.rest} • ~${item.calories} kcal</span>
      </div>
    `;

    card.addEventListener('click', () => {
      if (completedIds.includes(item.id)) {
        completedIds = completedIds.filter(id => id !== item.id);
      } else {
        completedIds.push(item.id);
      }
      renderWorkoutRoutine();
    });

    exerciseListContainer.appendChild(card);
  });
}

// Goal Button UI State
function updateGoalUI() {
  [goalMuscleBtn, goalFatLossBtn, goalEnduranceBtn].forEach(btn => {
    btn.className = 'goal-btn flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-orange-500/50';
  });

  if (currentGoal === 'muscle') {
    goalMuscleBtn.className = 'goal-btn flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all bg-orange-500 text-slate-950 border-orange-500 shadow-md';
  } else if (currentGoal === 'fatloss') {
    goalFatLossBtn.className = 'goal-btn flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all bg-orange-500 text-slate-950 border-orange-500 shadow-md';
  } else if (currentGoal === 'endurance') {
    goalEnduranceBtn.className = 'goal-btn flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all bg-orange-500 text-slate-950 border-orange-500 shadow-md';
  }
}

// Duration Button UI State
function updateDurationUI() {
  [time15Btn, time30Btn, time45Btn].forEach(btn => {
    btn.className = 'time-btn flex-1 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800';
  });

  if (currentDuration === 15) {
    time15Btn.className = 'time-btn flex-1 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm';
  } else if (currentDuration === 30) {
    time30Btn.className = 'time-btn flex-1 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm';
  } else if (currentDuration === 45) {
    time45Btn.className = 'time-btn flex-1 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm';
  }
}

// Event Listeners for Goal Selection
goalMuscleBtn.addEventListener('click', () => { currentGoal = 'muscle'; completedIds = []; updateGoalUI(); renderWorkoutRoutine(); });
goalFatLossBtn.addEventListener('click', () => { currentGoal = 'fatloss'; completedIds = []; updateGoalUI(); renderWorkoutRoutine(); });
goalEnduranceBtn.addEventListener('click', () => { currentGoal = 'endurance'; completedIds = []; updateGoalUI(); renderWorkoutRoutine(); });

// Event Listeners for Time Selection
time15Btn.addEventListener('click', () => { currentDuration = 15; completedIds = []; updateDurationUI(); renderWorkoutRoutine(); });
time30Btn.addEventListener('click', () => { currentDuration = 30; completedIds = []; updateDurationUI(); renderWorkoutRoutine(); });
time45Btn.addEventListener('click', () => { currentDuration = 45; completedIds = []; updateDurationUI(); renderWorkoutRoutine(); });

// Reset Progress Button
resetProgressBtn.addEventListener('click', () => {
  completedIds = [];
  renderWorkoutRoutine();
});

// Theme Switcher Logic
let isDark = true;
themeToggleBtn.addEventListener('click', () => {
  isDark = !isDark;
  if (isDark) {
    document.documentElement.classList.add('dark');
    themeToggleBtn.textContent = '🌙';
  } else {
    document.documentElement.classList.remove('dark');
    themeToggleBtn.textContent = '☀️';
  }
});

// DECISIONS.md Modal Logic
const openDecisionsNav = document.getElementById('openDecisionsBtnNav');
const openDecisionsHero = document.getElementById('openDecisionsBtnHero');
const openDecisionsFooter = document.getElementById('openDecisionsBtnFooter');
const closeDecisionsModalBtn = document.getElementById('closeDecisionsModalBtn');
const closeDecisionsModalBtn2 = document.getElementById('closeDecisionsModalBtn2');

const toggleDecisionsModal = (show) => {
  if (show) {
    decisionsModal.classList.remove('hidden');
    decisionsModal.classList.add('flex');
  } else {
    decisionsModal.classList.add('hidden');
    decisionsModal.classList.remove('flex');
  }
};

[openDecisionsNav, openDecisionsHero, openDecisionsFooter].forEach(btn => {
  btn?.addEventListener('click', () => toggleDecisionsModal(true));
});

[closeDecisionsModalBtn, closeDecisionsModalBtn2].forEach(btn => {
  btn?.addEventListener('click', () => toggleDecisionsModal(false));
});

// Easter Egg Modal Logic (Hidden Trigger)
const secretDotBtn = document.getElementById('secretDotBtn');
const brandLogoBtn = document.getElementById('brandLogoBtn');
const closeEasterEggModalBtn = document.getElementById('closeEasterEggModalBtn');
const closeEasterEggModalBtn2 = document.getElementById('closeEasterEggModalBtn2');

const toggleEasterEggModal = (show) => {
  if (show) {
    easterEggModal.classList.remove('hidden');
    easterEggModal.classList.add('flex');
  } else {
    easterEggModal.classList.add('hidden');
    easterEggModal.classList.remove('flex');
  }
};

[secretDotBtn, brandLogoBtn].forEach(btn => {
  btn?.addEventListener('click', () => toggleEasterEggModal(true));
});

[closeEasterEggModalBtn, closeEasterEggModalBtn2].forEach(btn => {
  btn?.addEventListener('click', () => toggleEasterEggModal(false));
});

// Konami Code Global Listener
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

window.addEventListener('keydown', (e) => {
  const expectedKey = KONAMI_CODE[konamiIndex];
  if (e.key.toLowerCase() === expectedKey.toLowerCase()) {
    konamiIndex++;
    if (konamiIndex === KONAMI_CODE.length) {
      toggleEasterEggModal(true);
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

// Initial Render
renderWorkoutRoutine();
