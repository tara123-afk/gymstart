export const PLANS = {
  "Lose Weight": {
    2: [
      { day: "Tuesday", label: "Cardio + Core",     exercises: ["Treadmill walk/jog 20 min", "Bicycle crunches", "Mountain climbers", "Plank hold 30 sec"] },
      { day: "Friday",  label: "Full Body Circuit", exercises: ["Bodyweight squats", "Push-ups", "Dumbbell rows", "Jumping jacks 3×30"] },
    ],
    3: [
      { day: "Monday",    label: "Cardio + Core",    exercises: ["Treadmill jog 25 min", "Leg raises", "Plank", "Bicycle crunches"] },
      { day: "Wednesday", label: "Full Body Circuit", exercises: ["Goblet squat", "Dumbbell press", "Seated row", "Burpees"] },
      { day: "Friday",    label: "HIIT Cardio",       exercises: ["Jump rope 3×2 min", "Box step-ups", "High knees", "Cool-down walk"] },
    ],
    4: [
      { day: "Monday",   label: "Lower Body",  exercises: ["Leg press", "Lunges", "Calf raises", "Glute bridges"] },
      { day: "Tuesday",  label: "Cardio",      exercises: ["Treadmill 30 min", "Stair climber 10 min"] },
      { day: "Thursday", label: "Upper Body",  exercises: ["Dumbbell press", "Lat pulldown", "Tricep dips", "Bicep curls"] },
      { day: "Saturday", label: "HIIT + Core", exercises: ["Burpees 3×10", "Mountain climbers", "Plank 45 sec", "Jumping lunges"] },
    ],
    5: [
      { day: "Monday",    label: "Cardio",      exercises: ["Treadmill jog 30 min", "Cool-down stretch"] },
      { day: "Tuesday",   label: "Lower Body",  exercises: ["Squats", "Leg press", "Lunges", "Calf raises"] },
      { day: "Wednesday", label: "Active Rest", exercises: ["Light walk 20 min", "Foam rolling"] },
      { day: "Thursday",  label: "Upper Body",  exercises: ["Push-ups", "Dumbbell rows", "Shoulder press", "Lat pulldown"] },
      { day: "Saturday",  label: "HIIT + Core", exercises: ["Burpees", "Mountain climbers", "Plank", "Bicycle crunches"] },
    ],
  },
  "Build Strength": {
    2: [
      { day: "Monday",   label: "Full Body A", exercises: ["Barbell squat 3×5", "Bench press 3×5", "Deadlift 1×5", "Plank 3×30s"] },
      { day: "Thursday", label: "Full Body B", exercises: ["Barbell squat 3×5", "Overhead press 3×5", "Barbell row 3×5", "Dead bug"] },
    ],
    3: [
      { day: "Monday",    label: "Full Body A", exercises: ["Squats", "Push-ups", "Lat pulldown", "Plank"] },
      { day: "Wednesday", label: "Full Body B", exercises: ["Leg press", "Dumbbell press", "Seated row", "Dead bug"] },
      { day: "Friday",    label: "Full Body C", exercises: ["Lunges", "Shoulder press", "Assisted pull-up", "Bicycle crunch"] },
    ],
    4: [
      { day: "Monday",   label: "Lower Body",   exercises: ["Barbell squat", "Romanian deadlift", "Leg press", "Calf raises"] },
      { day: "Tuesday",  label: "Upper Push",   exercises: ["Bench press", "Shoulder press", "Tricep dips", "Push-ups"] },
      { day: "Thursday", label: "Lower Body B", exercises: ["Deadlift", "Leg curls", "Bulgarian split squat", "Plank"] },
      { day: "Friday",   label: "Upper Pull",   exercises: ["Pull-ups / lat pulldown", "Seated row", "Bicep curls", "Face pulls"] },
    ],
    5: [
      { day: "Monday",    label: "Chest + Triceps",  exercises: ["Bench press", "Incline dumbbell press", "Tricep dips", "Cable fly"] },
      { day: "Tuesday",   label: "Back + Biceps",    exercises: ["Deadlift", "Lat pulldown", "Seated row", "Bicep curls"] },
      { day: "Wednesday", label: "Active Rest",      exercises: ["Light cardio 20 min", "Stretching"] },
      { day: "Thursday",  label: "Legs",             exercises: ["Squat", "Leg press", "Romanian deadlift", "Leg curls"] },
      { day: "Friday",    label: "Shoulders + Core", exercises: ["Overhead press", "Lateral raises", "Plank", "Hollow hold"] },
    ],
  },
  "Gain Muscle": {
    2: [
      { day: "Tuesday", label: "Upper Body", exercises: ["Bench press", "Lat pulldown", "Shoulder press", "Bicep curls"] },
      { day: "Friday",  label: "Lower Body", exercises: ["Barbell squat", "Leg press", "Romanian deadlift", "Calf raises"] },
    ],
    3: [
      { day: "Monday",    label: "Push", exercises: ["Bench press", "Incline dumbbell", "Overhead press", "Tricep dips"] },
      { day: "Wednesday", label: "Pull", exercises: ["Deadlift", "Lat pulldown", "Seated row", "Bicep curls"] },
      { day: "Friday",    label: "Legs", exercises: ["Squats", "Leg press", "Romanian DL", "Calf raises"] },
    ],
    4: [
      { day: "Monday",   label: "Chest + Tri",      exercises: ["Bench press", "Dumbbell fly", "Tricep pushdown", "Push-ups"] },
      { day: "Tuesday",  label: "Back + Bi",         exercises: ["Deadlift", "Pull-ups", "Seated row", "Hammer curls"] },
      { day: "Thursday", label: "Legs",              exercises: ["Squat", "Leg press", "Leg curl", "Calf raises"] },
      { day: "Friday",   label: "Shoulders + Core",  exercises: ["Overhead press", "Lateral raise", "Plank", "Cable crunches"] },
    ],
    5: [
      { day: "Monday",    label: "Chest",       exercises: ["Bench press", "Incline press", "Cable fly", "Push-ups"] },
      { day: "Tuesday",   label: "Back",        exercises: ["Deadlift", "Pull-ups", "Lat pulldown", "Seated row"] },
      { day: "Wednesday", label: "Legs",        exercises: ["Squat", "Leg press", "Romanian DL", "Calf raises"] },
      { day: "Thursday",  label: "Shoulders",   exercises: ["OHP", "Lateral raises", "Front raise", "Face pulls"] },
      { day: "Friday",    label: "Arms + Core", exercises: ["Bicep curls", "Tricep dips", "Plank", "Bicycle crunches"] },
    ],
  },
  "Improve Fitness": {
    2: [
      { day: "Tuesday", label: "Cardio + Strength", exercises: ["Treadmill 20 min", "Bodyweight squats", "Push-ups", "Plank"] },
      { day: "Friday",  label: "Full Body",         exercises: ["Jump rope 5 min", "Dumbbell rows", "Lunges", "Cool-down stretch"] },
    ],
    3: [
      { day: "Monday",    label: "Cardio",           exercises: ["Treadmill 25 min", "Stretching"] },
      { day: "Wednesday", label: "Strength Circuit", exercises: ["Squats", "Push-ups", "Rows", "Plank"] },
      { day: "Friday",    label: "Mixed Fitness",    exercises: ["Cycling 20 min", "Lunges", "Dumbbell press", "Core work"] },
    ],
    4: [
      { day: "Monday",   label: "Cardio",    exercises: ["Treadmill jog 30 min", "Cool-down"] },
      { day: "Tuesday",  label: "Strength",  exercises: ["Squats", "Bench press", "Rows", "Core"] },
      { day: "Thursday", label: "Cardio",    exercises: ["Bike 25 min", "Jump rope 5 min"] },
      { day: "Saturday", label: "Full Body", exercises: ["Deadlift", "Push-ups", "Lunges", "Plank"] },
    ],
    5: [
      { day: "Monday",    label: "Cardio",  exercises: ["Treadmill 30 min"] },
      { day: "Tuesday",   label: "Upper",   exercises: ["Push-ups", "Dumbbell rows", "Shoulder press"] },
      { day: "Wednesday", label: "Cardio",  exercises: ["Bike 25 min", "Stretching"] },
      { day: "Thursday",  label: "Lower",   exercises: ["Squats", "Lunges", "Calf raises", "Glute bridges"] },
      { day: "Saturday",  label: "HIIT",    exercises: ["Burpees", "Mountain climbers", "Jump rope", "Plank"] },
    ],
  },
};
