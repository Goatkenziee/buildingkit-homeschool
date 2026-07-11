"use client";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LessonPlan } from "@/types/curriculum";
import { getSubject } from "@/lib/curriculum-data";
import { BookTemplate, Clock, ListChecks, Play } from "lucide-react";

export function LessonPlanCard({ lesson }: { lesson: LessonPlan }) {
  const subject = getSubject(lesson.subject);
  return (
    <Card className="transition-all duration-200 hover:shadow-md group">
      <CardContent className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <div className={`rounded-lg bg-gradient-to-br ${subject?.color || "from-gray-500 to-gray-600"} p-2 text-white`}>
            <BookTemplate className="h-4 w-4" />
          </div>
          <Badge tone="default" className="text-[10px]">{lesson.grade}</Badge>
        </div>
        <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary transition-colors">{lesson.title}</h3>
        <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{lesson.description}</p>
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {lesson.duration}
          </span>
          <span className="flex items-center gap-1">
            <ListChecks className="h-3 w-3" /> {lesson.objectives.length} objectives
          </span>
          <span className="flex items-center gap-1">
            <BookTemplate className="h-3 w-3" /> {lesson.steps.length} steps
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {lesson.objectives.slice(0, 2).map((obj, i) => (
            <span key={i} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground line-clamp-1 max-w-[180px]">
              {obj}
            </span>
          ))}
          {lesson.objectives.length > 2 && (
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              +{lesson.objectives.length - 2} more
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="px-5 pb-4">
        <Button size="sm" className="w-full gap-1.5 text-xs">
          <Play className="h-3.5 w-3.5" /> Start Lesson
        </Button>
      </CardFooter>
    </Card>
  );
}
