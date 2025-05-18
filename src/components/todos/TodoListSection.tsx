
"use client";

import { useState, useEffect, useMemo } from "react";
import type { ToDoTask } from "@/lib/types";
import { TodoItem } from "./TodoItem";
import { TodoForm } from "./TodoForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TODOS_STORAGE_KEY = "pixelBloomTodos";

export function TodoListSection() {
  const [todos, setTodos] = useState<ToDoTask[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedTodos = localStorage.getItem(TODOS_STORAGE_KEY);
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleAddTask = (taskData: Omit<ToDoTask, "id" | "completed" | "createdAt">) => {
    const newTask: ToDoTask = {
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
      ...taskData,
    };
    setTodos((prevTodos) => [newTask, ...prevTodos]);
    toast({ title: "Task Added!", description: `"${taskData.title}" has been added to your list.`});
  };

  const handleToggleComplete = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    const taskToDelete = todos.find(t => t.id === id);
    setTodos((prevTodos) => prevTodos.filter((task) => task.id !== id));
    if (taskToDelete) {
      toast({ title: "Task Deleted", description: `"${taskToDelete.title}" has been removed.`, variant: "destructive" });
    }
  };
  
  const sortedTodos = useMemo(() => {
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    return [...todos].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1; // Incomplete tasks first
      }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); // Newest first among same priority
    });
  }, [todos]);

  return (
    <Card className="w-full h-full flex flex-col shadow-xl bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="pixel-font text-2xl text-primary">To-Do List</CardTitle>
        <CardDescription>Organize your tasks and check them off!</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col p-4">
        <TodoForm onAddTask={handleAddTask} />
        {sortedTodos.length === 0 ? (
          <div className="flex-grow flex flex-col items-center justify-center text-muted-foreground text-center py-10">
            <CheckSquare className="h-12 w-12 mb-4" />
            <p className="pixel-font text-lg">All clear!</p>
            <p>Add some tasks to get started.</p>
          </div>
        ) : (
          <div className="space-y-2 overflow-y-auto flex-grow">
            {sortedTodos.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
