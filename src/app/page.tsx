
import { AppShell } from "@/components/layout/AppShell";
import { HabitTrackerSection } from "@/components/habits/HabitTrackerSection";
import { TodoListSection } from "@/components/todos/TodoListSection";
import { HomeworkOrganizerSection } from "@/components/homework/HomeworkOrganizerSection";
import Image from 'next/image';

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="pixel-font text-xl text-primary mb-4">Welcome to Pixel Bloom!</h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Cultivate your productivity and watch your goals blossom. Track habits, manage tasks, and organize homework with a delightful pixel-art touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[60vh]">
          {/* Habit Tracker Tile */}
          <div className="lg:col-span-1">
            <HabitTrackerSection />
          </div>

          {/* To-Do List Tile */}
          <div className="lg:col-span-1">
            <TodoListSection />
          </div>

          {/* Homework Organizer Tile */}
          <div className="lg:col-span-1">
            <HomeworkOrganizerSection />
          </div>
        </div>
        
        <div className="mt-12 p-6 rounded-lg bg-primary/10 flex flex-col md:flex-row items-center gap-6">
          <div>
            <h3 className="pixel-font text-m text-primary mb-2">Stay Organized and Blooming!</h3>
            <p className="text-foreground/70">
              Pixel Bloom is designed to be your charming companion in achieving your daily goals. 
              Set reminders, track progress, and enjoy the journey of self-improvement.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
