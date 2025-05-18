
"use client";

import { useState, useEffect } from "react";
import type { Habit } from "@/lib/types";
import { HabitItem } from "./HabitItem";
import { HabitForm } from "./HabitForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusCircle, ListChecks } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const HABITS_STORAGE_KEY = "pixelBloomHabits";

export function HabitTrackerSection() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    const storedHabits = localStorage.getItem(HABITS_STORAGE_KEY);
    if (storedHabits) {
      setHabits(JSON.parse(storedHabits));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  // Reset habit progress based on frequency
  useEffect(() => {
    const today = new Date();
    const updatedHabits = habits.map(habit => {
      if (!habit.lastCompletedDate) return habit;

      const lastCompleted = new Date(habit.lastCompletedDate);
      let needsReset = false;

      if (habit.frequency === 'daily') {
        if (today.toDateString() !== lastCompleted.toDateString()) {
          needsReset = true;
        }
      } else if (habit.frequency === 'weekly') {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1)); // Monday as start of week
        startOfWeek.setHours(0,0,0,0);
        if (lastCompleted < startOfWeek) {
          needsReset = true;
        }
      } else if (habit.frequency === 'monthly') {
         if (today.getFullYear() > lastCompleted.getFullYear() || 
            (today.getFullYear() === lastCompleted.getFullYear() && today.getMonth() > lastCompleted.getMonth())) {
          needsReset = true;
        }
      }
      
      return needsReset ? { ...habit, completedCount: 0 } : habit;
    });

    if (JSON.stringify(updatedHabits) !== JSON.stringify(habits)) {
      setHabits(updatedHabits);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Check daily on component mount/load

  const handleAddOrUpdateHabit = (habitData: Habit) => {
    if (editingHabit) {
      setHabits(habits.map((h) => (h.id === habitData.id ? habitData : h)));
      toast({ title: "Habit Updated!", description: `${habitData.title} has been updated.` });
    } else {
      setHabits([habitData, ...habits]);
      toast({ title: "Habit Added!", description: `${habitData.title} is now being tracked.` });
    }
    setIsDialogOpen(false);
    setEditingHabit(undefined);
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsDialogOpen(true);
  };

  const handleDeleteHabit = (id: string) => {
    const habitToDelete = habits.find(h => h.id === id);
    setHabits(habits.filter((h) => h.id !== id));
    if (habitToDelete) {
      toast({ title: "Habit Deleted", description: `${habitToDelete.title} has been removed.`, variant: "destructive" });
    }
  };

  const handleToggleComplete = (id: string) => {
    setHabits(
      habits.map((h) => {
        if (h.id === id) {
          const canComplete = h.completedCount < h.goal;
          if (canComplete) {
            return { ...h, completedCount: h.completedCount + 1, lastCompletedDate: new Date().toISOString() };
          }
          // If goal already met for daily, don't increment. For others, this is fine if user wants to overachieve, UI will reflect goal.
          if (h.frequency === 'daily' && h.completedCount >= h.goal && new Date(h.lastCompletedDate || 0).toDateString() === new Date().toDateString()) {
             toast({ title: "Already Done!", description: "You've already completed this daily habit today." });
             return h; // Already completed daily goal today
          }
           // If goal met, but not daily, let it pass (user might want to log extra)
          if (h.completedCount >= h.goal && h.frequency !== 'daily') {
             toast({ title: "Goal Met!", description: `You've met your goal for ${h.title} this ${h.frequency}.` });
             return { ...h, completedCount: h.completedCount + 1, lastCompletedDate: new Date().toISOString() }; // Allow overachieving for weekly/monthly if desired
          }
          if (h.completedCount >= h.goal) {
            toast({ title: "Goal Reached!", description: `You've already reached your goal for ${h.title}.` });
            return h;
          }
        }
        return h;
      })
    );
  };
  

  const openAddDialog = () => {
    setEditingHabit(undefined);
    setIsDialogOpen(true);
  };

  return (
    <Card className="w-full h-full flex flex-col shadow-xl bg-card/80 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="pixel-font text-2xl text-primary">Habit Tracker</CardTitle>
          <CardDescription>Manage your daily, weekly, or monthly habits.</CardDescription>
        </div>
        <Button onClick={openAddDialog} size="lg" aria-label="Add new habit">
          <PlusCircle className="mr-2 h-5 w-5" /> Add Habit
        </Button>
      </CardHeader>
      <CardContent className="flex-grow space-y-4 overflow-y-auto p-4">
        {habits.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            <ListChecks className="mx-auto h-12 w-12 mb-4" />
            <p className="pixel-font text-lg">No habits yet!</p>
            <p>Click "Add Habit" to get started.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {habits.map((habit) => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEditHabit}
                onDelete={handleDeleteHabit}
              />
            ))}
          </div>
        )}
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={(isOpen) => {
        setIsDialogOpen(isOpen);
        if (!isOpen) setEditingHabit(undefined);
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="pixel-font">{editingHabit ? "Edit Habit" : "Add New Habit"}</DialogTitle>
          </DialogHeader>
          <HabitForm
            onSubmit={handleAddOrUpdateHabit}
            initialData={editingHabit}
            onCancel={() => {
              setIsDialogOpen(false);
              setEditingHabit(undefined);
            }}
          />
        </DialogContent>
      </Dialog>
    </Card>
  );
}
