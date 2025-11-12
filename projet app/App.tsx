import { useState, useEffect } from 'react';
import { ExerciseList } from './components/ExerciseList';
import { WorkoutForm } from './components/WorkoutForm';
import { ProgressCharts } from './components/ProgressCharts';
import { Dumbbell, TrendingUp, Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

export interface Workout {
  id: string;
  exerciseName: string;
  weight: number;
  reps: number;
  sets: number;
  date: string;
}

const EXERCISES = [
  'Bench press',
  'Chest fly',
  'Lat pulldown',
  'Extension latérales (poulie)',
  'Développé militaire',
  'Reverse machine flyes',
  'Seated cable row',
  'Deadlift',
  'Squat',
  'Leg extension',
  'Presse cuisse',
  'Presse mollets',
  'Curl pupitre',
  'Curl marteau',
  'Extension triceps'
];

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('workouts');
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  const handleAddWorkout = (workout: Omit<Workout, 'id'>) => {
    const newWorkout: Workout = {
      ...workout,
      id: Date.now().toString()
    };
    setWorkouts([...workouts, newWorkout]);
    setShowForm(false);
  };

  const handleSelectExercise = (exercise: string) => {
    setSelectedExercise(exercise);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 pb-20 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-xl">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1>Ma Progression</h1>
              <p className="text-gray-500 text-sm">{workouts.length} entraînements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <Tabs defaultValue="exercises" className="w-full">
        <TabsList className="w-full grid grid-cols-2 bg-gray-100 border-b border-gray-200 rounded-none h-14">
          <TabsTrigger value="exercises" className="data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
            <Dumbbell className="w-4 h-4 mr-2" />
            Exercices
          </TabsTrigger>
          <TabsTrigger value="progress" className="data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
            <TrendingUp className="w-4 h-4 mr-2" />
            Progression
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exercises" className="m-0 p-4">
          {showForm ? (
            <WorkoutForm
              exercises={EXERCISES}
              selectedExercise={selectedExercise}
              onSubmit={handleAddWorkout}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <ExerciseList
              exercises={EXERCISES}
              workouts={workouts}
              onSelectExercise={handleSelectExercise}
            />
          )}
        </TabsContent>

        <TabsContent value="progress" className="m-0 p-4">
          <ProgressCharts workouts={workouts} exercises={EXERCISES} />
        </TabsContent>
      </Tabs>

      {/* Floating Action Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}