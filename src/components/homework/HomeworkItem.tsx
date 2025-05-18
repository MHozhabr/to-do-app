
"use client";

import type { Homework } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CalendarDays, Edit3, Trash2, CheckCircle2 } from "lucide-react";
import { format, differenceInDays, isPast } from "date-fns";

interface HomeworkItemProps {
  homework: Homework;
  onEdit: (homework: Homework) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export function HomeworkItem({ homework, onEdit, onDelete, onToggleComplete }: HomeworkItemProps) {
  const deadlineDate = new Date(homework.deadline);
  const daysLeft = differenceInDays(deadlineDate, new Date());
  const isOverdue = isPast(deadlineDate) && !homework.completed;

  let deadlineText;
  if (homework.completed) {
    deadlineText = "Completed!";
  } else if (isOverdue) {
    deadlineText = `Overdue by ${Math.abs(daysLeft)} day(s)`;
  } else if (daysLeft === 0) {
    deadlineText = "Due today!";
  } else if (daysLeft === 1) {
    deadlineText = "Due tomorrow!";
  } else {
    deadlineText = `Due in ${daysLeft} days`;
  }
  
  const deadlineColor = homework.completed ? "text-green-600" : isOverdue ? "text-destructive" : daysLeft < 3 ? "text-orange-500" : "text-muted-foreground";

  return (
    <Card className={`w-full shadow-lg hover:shadow-xl transition-shadow duration-300 ${homework.completed ? 'opacity-70 bg-muted/30' : ''}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg pixel-font">{homework.title}</CardTitle>
          <Badge variant={homework.completed ? "default" : "secondary"} className={homework.completed ? "bg-green-500 text-white" : ""}>
            {homework.completed ? "Done" : "Pending"}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4"/> 
            <span>{homework.courseName}</span>
        </div>
        {homework.description && <CardDescription>{homework.description}</CardDescription>}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
            <div className={`flex items-center gap-1 ${deadlineColor}`}>
                <CalendarDays className="h-4 w-4"/>
                <span>{format(deadlineDate, "PPP")} ({deadlineText})</span>
            </div>
        </div>
        <Progress value={homework.progress} aria-label={`${homework.title} progress`} className="h-3" />
        <p className="text-xs text-muted-foreground">Progress: {homework.progress}%</p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        {!homework.completed && (
          <Button variant="outline" size="sm" onClick={() => onToggleComplete(homework.id)} aria-label={`Mark ${homework.title} as complete`}>
            <CheckCircle2 className="mr-2 h-4 w-4" /> Mark as Done
          </Button>
        )}
        <Button variant="ghost" size="icon" onClick={() => onEdit(homework)} aria-label={`Edit ${homework.title}`}>
          <Edit3 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onDelete(homework.id)} aria-label={`Delete ${homework.title}`} className="text-destructive hover:text-destructive-foreground hover:bg-destructive">
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
