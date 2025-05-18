
"use client";

import type { Habit } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Edit3, Trash2, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HabitItemProps {
  habit: Habit;
  onToggleComplete: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id:string) => void;
}

export function HabitItem({ habit, onToggleComplete, onEdit, onDelete }: HabitItemProps) {
  const progressPercentage = habit.goal > 0 ? (habit.completedCount / habit.goal) * 100 : 0;

  const canMarkCompleteToday = () => {
    if (!habit.lastCompletedDate) return true; // Never completed
    const today = new Date().toISOString().split('T')[0];
    const lastCompletedDay = new Date(habit.lastCompletedDate).toISOString().split('T')[0];

    if (habit.frequency === 'daily') {
      return today !== lastCompletedDay;
    }
    // For weekly/monthly, we allow multiple completions up to goal, reset happens elsewhere
    return habit.completedCount < habit.goal;
  };

  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg pixel-font">{habit.title}</CardTitle>
          <Badge variant={habit.completedCount >= habit.goal ? "default" : "secondary"}>
            {habit.frequency.charAt(0).toUpperCase() + habit.frequency.slice(1)}
          </Badge>
        </div>
        {habit.description && <CardDescription>{habit.description}</CardDescription>}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Progress: {habit.completedCount} / {habit.goal}</span>
          {habit.reminder && <Bell className="w-4 h-4 text-accent" />}
        </div>
        <Progress value={progressPercentage} aria-label={`${habit.title} progress`} className="h-3" />
         {habit.lastCompletedDate && (
          <p className="text-xs text-muted-foreground">Last completed: {new Date(habit.lastCompletedDate).toLocaleDateString()}</p>
        )}
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggleComplete(habit.id)}
          disabled={!canMarkCompleteToday() && habit.completedCount >= habit.goal}
          aria-label={`Mark ${habit.title} as complete`}
        >
          <CheckCircle className="mr-2 h-4 w-4" />
          {canMarkCompleteToday() || habit.completedCount < habit.goal ? "Mark Done" : "Done"}
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onEdit(habit)} aria-label={`Edit ${habit.title}`}>
          <Edit3 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onDelete(habit.id)} aria-label={`Delete ${habit.title}`} className="text-destructive hover:text-destructive-foreground hover:bg-destructive">
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
