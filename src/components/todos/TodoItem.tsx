
"use client";

import type { ToDoTask } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PixelStarIcon } from "@/components/icons/PixelStarIcon";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  task: ToDoTask;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  high: "hsl(48, 95%, 65%)", // Yellow
  medium: "hsl(196, 70%, 75%)", // Light Blue
  low: "hsl(0, 80%, 75%)", // Light Red
};

export function TodoItem({ task, onToggleComplete, onDelete }: TodoItemProps) {
  return (
    <div className={cn(
      "flex items-center gap-3 p-3 rounded-lg transition-all duration-200 hover:bg-secondary/50",
      task.completed ? "bg-muted/30" : "bg-card"
    )}>
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={() => onToggleComplete(task.id)}
        aria-labelledby={`task-label-${task.id}`}
      />
      <label
        id={`task-label-${task.id}`}
        htmlFor={`task-${task.id}`}
        className={cn(
          "flex-grow text-sm cursor-pointer",
          task.completed ? "line-through text-muted-foreground" : "text-foreground"
        )}
      >
        {task.title}
      </label>
      <PixelStarIcon color={priorityColors[task.priority]} aria-label={`${task.priority} priority`} />
      <Button variant="ghost" size="icon" onClick={() => onDelete(task.id)} aria-label={`Delete task ${task.title}`} className="text-muted-foreground hover:text-destructive">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
