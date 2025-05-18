
"use client";

import type { Habit } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DialogFooter } from "@/components/ui/dialog";

const habitSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters.").max(50),
  description: z.string().max(200).optional(),
  frequency: z.enum(["daily", "weekly", "monthly"]),
  goal: z.coerce.number().min(1, "Goal must be at least 1."),
  reminder: z.boolean().default(false),
});

type HabitFormData = z.infer<typeof habitSchema>;

interface HabitFormProps {
  onSubmit: (data: Habit) => void;
  initialData?: Habit;
  onCancel: () => void;
}

export function HabitForm({ onSubmit, initialData, onCancel }: HabitFormProps) {
  const form = useForm<HabitFormData>({
    resolver: zodResolver(habitSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          description: initialData.description || "",
          frequency: initialData.frequency,
          goal: initialData.goal,
          reminder: initialData.reminder,
        }
      : {
          title: "",
          description: "",
          frequency: "daily",
          goal: 1,
          reminder: false,
        },
  });

  const handleSubmit = (values: HabitFormData) => {
    const habitData: Habit = {
      id: initialData?.id || crypto.randomUUID(),
      createdAt: initialData?.createdAt || new Date().toISOString(),
      completedCount: initialData?.completedCount || 0,
      lastCompletedDate: initialData?.lastCompletedDate,
      ...values,
    };
    onSubmit(habitData);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Morning Jog" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="A short description of your habit" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="frequency"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Frequency</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="goal"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Goal</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 3 (times per week)" {...field} />
              </FormControl>
              <FormDescription>
                How many times you aim to complete this habit per {form.getValues("frequency")} period.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reminder"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Enable Reminders</FormLabel>
                <FormDescription>
                  Get a reminder for this habit. (UI only, no actual notifications)
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit">{initialData ? "Save Changes" : "Add Habit"}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
