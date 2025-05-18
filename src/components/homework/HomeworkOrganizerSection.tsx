
"use client";

import { useState, useEffect, useMemo } from "react";
import type { Homework } from "@/lib/types";
import { HomeworkItem } from "./HomeworkItem";
import { HomeworkForm } from "./HomeworkForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PlusCircle, BookMarked } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isPast } from "date-fns";

const HOMEWORK_STORAGE_KEY = "pixelBloomHomework";

export function HomeworkOrganizerSection() {
  const [homeworkList, setHomeworkList] = useState<Homework[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingHomework, setEditingHomework] = useState<Homework | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    const storedHomework = localStorage.getItem(HOMEWORK_STORAGE_KEY);
    if (storedHomework) {
      setHomeworkList(JSON.parse(storedHomework));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(HOMEWORK_STORAGE_KEY, JSON.stringify(homeworkList));
  }, [homeworkList]);

  const handleAddOrUpdateHomework = (homeworkData: Homework) => {
    if (editingHomework) {
      setHomeworkList(homeworkList.map((h) => (h.id === homeworkData.id ? homeworkData : h)));
      toast({ title: "Homework Updated!", description: `"${homeworkData.title}" has been updated.`});
    } else {
      setHomeworkList([homeworkData, ...homeworkList]);
      toast({ title: "Homework Added!", description: `"${homeworkData.title}" has been added.`});
    }
    setIsDialogOpen(false);
    setEditingHomework(undefined);
  };

  const handleEditHomework = (homework: Homework) => {
    setEditingHomework(homework);
    setIsDialogOpen(true);
  };

  const handleDeleteHomework = (id: string) => {
    const hwToDelete = homeworkList.find(h => h.id === id);
    setHomeworkList(homeworkList.filter((h) => h.id !== id));
    if (hwToDelete) {
      toast({ title: "Homework Deleted", description: `"${hwToDelete.title}" removed.`, variant: "destructive" });
    }
  };

  const handleToggleComplete = (id: string) => {
    setHomeworkList(
      homeworkList.map((h) =>
        h.id === id ? { ...h, completed: true, progress: 100 } : h
      )
    );
    const hwCompleted = homeworkList.find(h => h.id === id);
    if (hwCompleted) {
       toast({ title: "Homework Completed!", description: `Great job on finishing "${hwCompleted.title}"!`});
    }
  };
  
  const openAddDialog = () => {
    setEditingHomework(undefined);
    setIsDialogOpen(true);
  };

  const sortedHomework = useMemo(() => {
    return [...homeworkList].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1; // Incomplete tasks first
      }
      const deadlineA = new Date(a.deadline).getTime();
      const deadlineB = new Date(b.deadline).getTime();
      if (isPast(new Date(a.deadline)) && !a.completed && (!isPast(new Date(b.deadline)) || b.completed)) return -1; // Overdue incomplete first
      if (isPast(new Date(b.deadline)) && !b.completed && (!isPast(new Date(a.deadline)) || a.completed)) return 1;
      return deadlineA - deadlineB; // Sort by deadline
    });
  }, [homeworkList]);


  return (
    <Card className="w-full h-full flex flex-col shadow-xl bg-card/80 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="pixel-font text-2xl text-primary">Homework Organizer</CardTitle>
          <CardDescription>Keep track of your assignments and deadlines.</CardDescription>
        </div>
        <Button onClick={openAddDialog} size="lg" aria-label="Add new homework">
          <PlusCircle className="mr-2 h-5 w-5" /> Add Homework
        </Button>
      </CardHeader>
      <CardContent className="flex-grow space-y-4 overflow-y-auto p-4">
        {sortedHomework.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            <BookMarked className="mx-auto h-12 w-12 mb-4" />
            <p className="pixel-font text-lg">No homework assignments yet!</p>
            <p>Click "Add Homework" to get started.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sortedHomework.map((hw) => (
              <HomeworkItem
                key={hw.id}
                homework={hw}
                onEdit={handleEditHomework}
                onDelete={handleDeleteHomework}
                onToggleComplete={handleToggleComplete}
              />
            ))}
          </div>
        )}
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={(isOpen) => {
        setIsDialogOpen(isOpen);
        if(!isOpen) setEditingHomework(undefined);
      }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="pixel-font">{editingHomework ? "Edit Homework" : "Add New Homework"}</DialogTitle>
          </DialogHeader>
          <HomeworkForm
            onSubmit={handleAddOrUpdateHomework}
            initialData={editingHomework}
            onCancel={() => {
              setIsDialogOpen(false);
              setEditingHomework(undefined);
            }}
          />
        </DialogContent>
      </Dialog>
    </Card>
  );
}

