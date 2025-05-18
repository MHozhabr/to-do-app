
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ToDoTask } from "@/lib/types";
import { Plus } from "lucide-react";

const todoSchema = z.object({
  title: z.string().min(1, "Task title cannot be empty.").max(100, "Task title is too long."),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

type ToDoFormData = z.infer<typeof todoSchema>;

interface TodoFormProps {
  onAddTask: (taskData: Omit<ToDoTask, "id" | "completed" | "createdAt">) => void;
}

export function TodoForm({ onAddTask }: TodoFormProps) {
  const form = useForm<ToDoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
      priority: "medium",
    },
  });

  const handleSubmit = (values: ToDoFormData) => {
    onAddTask(values);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex gap-2 items-end p-1 border-b pb-4 mb-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormLabel className="sr-only">Task Title</FormLabel>
              <FormControl>
                <Input placeholder="What needs to be done?" {...field} className="text-base"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priority"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Priority</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="icon" aria-label="Add task">
          <Plus className="h-5 w-5" />
        </Button>
      </form>
    </Form>
  );
}
