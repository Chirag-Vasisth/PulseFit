import React, { useState } from 'react';
import { Dumbbell, Flame, CheckCircle, Clock, Zap, RotateCcw, Award, Play } from 'lucide-react';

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

export default function WorkoutPlanner() {
  const [goal, setGoal] = useState('muscle'); // 'muscle' | 'fatloss' | 'endurance'
  const [duration, setDuration] = useState(15); // 15 | 30 | 45
  const [completedList, setCompletedList] = useState([]);

  const exercises = WORKOUT_DATABASE[goal][duration];
  const totalCalories = exercises.reduce((acc, curr) => acc + curr.calories, 0);
  const completedCount = completedList.length;
  const progressPercent = Math.round((completedCount / exercises.length) * 100);

  const toggleExercise = (id) => {
    if (completedList.includes(id)) {
      setCompletedList(completedList.filter(item => item !== id));
    } else {
      setCompletedList([...completedList, id]);
    }
  };

  const handleReset = () => {
    setCompletedList([]);
  };

  return (
    <section id="planner" className="py-12 md:py-20 bg-slate-100/70 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold border border-orange-500/20">
            <Zap className="w-3.5 h-3.5" />
            LIVE INTERACTIVE WORKOUT GENERATOR
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Create Your Daily Routine Instantly
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Select your goal and available time below to generate a tailored bodyweight routine.
          </p>
        </div>

        {/* Control Bar: Goal & Duration Selectors */}
        <div className="mb-8 p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 shadow-md space-y-6">
          
          {/* Step 1: Fitness Goal */}
          <div>
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 font-mono">
              Step 1: Choose Your Fitness Goal
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <button
                onClick={() => { setGoal('muscle'); setCompletedList([]); }}
                className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all ${
                  goal === 'muscle'
                    ? 'bg-orange-500 text-slate-950 border-orange-500 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-orange-500/50'
                }`}
              >
                <Dumbbell className="w-4 h-4" />
                💪 Build Muscle
              </button>

              <button
                onClick={() => { setGoal('fatloss'); setCompletedList([]); }}
                className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all ${
                  goal === 'fatloss'
                    ? 'bg-orange-500 text-slate-950 border-orange-500 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-orange-500/50'
                }`}
              >
                <Flame className="w-4 h-4" />
                🔥 Burn Calories
              </button>

              <button
                onClick={() => { setGoal('endurance'); setCompletedList([]); }}
                className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-bold transition-all ${
                  goal === 'endurance'
                    ? 'bg-orange-500 text-slate-950 border-orange-500 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-orange-500/50'
                }`}
              >
                <Zap className="w-4 h-4" />
                🏃 Stamina & Cardio
              </button>

            </div>
          </div>

          {/* Step 2: Time Available */}
          <div>
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 font-mono">
              Step 2: Choose Available Time
            </div>
            <div className="flex items-center gap-3">
              {[15, 30, 45].map((time) => (
                <button
                  key={time}
                  onClick={() => { setDuration(time); setCompletedList([]); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                    duration === time
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {time} Mins
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Generated Workout Routine Card */}
        <div className="rounded-3xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 shadow-xl overflow-hidden">
          
          {/* Routine Header */}
          <div className="p-6 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            
            <div>
              <div className="text-xs font-mono font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                Target Routine: {goal.toUpperCase()} ({duration} MINS)
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-1">
                Your Customized Workout Plan
              </h3>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400 font-bold">
                <Flame className="w-4 h-4 fill-orange-500" />
                <span>Est. Burn: ~{totalCalories} kcal</span>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
            </div>

          </div>

          {/* Completion Progress Bar */}
          <div className="px-6 py-3 bg-orange-500/10 border-b border-orange-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-orange-700 dark:text-orange-300">
              <CheckCircle className="w-4 h-4 text-orange-500" />
              <span>Routine Progress: {completedCount} / {exercises.length} Completed ({progressPercent}%)</span>
            </div>
            <div className="w-36 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Exercise List */}
          <div className="p-6 divide-y divide-slate-100 dark:divide-slate-900 space-y-4">
            {exercises.map((item) => {
              const isChecked = completedList.includes(item.id);
              return (
                <div 
                  key={item.id}
                  onClick={() => toggleExercise(item.id)}
                  className={`pt-4 first:pt-0 flex items-start justify-between gap-4 cursor-pointer group p-3 rounded-xl transition-all ${
                    isChecked ? 'bg-orange-500/5 dark:bg-orange-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                    />
                    <div>
                      <h4 className={`text-sm font-bold ${isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'}`}>
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs font-mono shrink-0">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">{item.sets}</span>
                    <span className="text-slate-400 block text-[11px]">{item.rest} • ~{item.calories} kcal</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
