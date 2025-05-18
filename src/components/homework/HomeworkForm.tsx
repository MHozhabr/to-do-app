
"use client";

import type { Homework } from "@/lib/types";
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Slider } from "@/components/ui/slider";
import { DialogFooter } from "@/components/ui/dialog";

const homeworkSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters.").max(50),
  description: z.string().max(200).optional(),
  courseName: z.string().min(1, "Course name is required.").max(50),
  deadline: z.date({ required_error: "Deadline is required." }),
  progress: z.number().min(0).max(100).default(0),
});

type HomeworkFormData = z.infer<typeof homeworkSchema>;

interface HomeworkFormProps {
  onSubmit: (data: Homework) => void;
  initialData?: Homework;
  onCancel: () => void;
}

export function HomeworkForm({ onSubmit, initialData, onCancel }: HomeworkFormProps) {
  const form = useForm<HomeworkFormData>({
    resolver: zodResolver(homeworkSchema),
    defaultValues: initialData
      ? {
          ...initialData,
          deadline: new Date(initialData.deadline),
          description: initialData.description || "",
        }
      : {
          title: "",
          description: "",
          courseName: "",
          deadline: undefined,
          progress: 0,
        },
  });

  const handleSubmit = (values: HomeworkFormData) => {
    const homeworkData: Homework = {
      id: initialData?.id || crypto.randomUUID(),
      completed: values.progress === 100,
      createdAt: initialData?.createdAt || new Date().toISOString(),
      ...values,
      deadline: values.deadline.toISOString(),
    };
    onSubmit(homeworkData);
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
                <Input placeholder="e.g., Chapter 5 Reading" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="courseName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Course Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., History 101" {...field} />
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
                <Textarea placeholder="Details about the assignment" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="deadline"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Deadline</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate()-1)) } // disable past dates
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="progress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Progress: {field.value}%</FormLabel>
              <FormControl>
                <Slider
                  defaultValue={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  max={100}
                  step={5}
                />
              </FormControl>
              <FormDescription>
                Track how much of the homework is completed.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
         <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit">{initialData ? "Save Changes" : "Add Homework"}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
