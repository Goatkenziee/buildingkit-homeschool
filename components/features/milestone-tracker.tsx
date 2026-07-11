"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Milestone } from "@/types/curriculum";
import { getSubject } from "@/lib/curriculum-data";
import { CheckCircle2, Circle, Trophy, Sparkles } from "lucide-react";

export function MilestoneTracker({ milestones }: { milestones: Milestone[] }) {
  const [checked, setChecked] = useState<string[]>([]);
  const completed = checked.length;
  const total = milestones.length;

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h3 className="font-semibold text-sm">Milestones</h3>
          </div>
          <Badge tone="default" className="text-[10px]">
            {completed}/{total}
          </Badge>
        </div>
        {completed > 0 && (
          <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
              style={{ width: `${(completed / total) * 100}%` }}
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-1.5">
        {milestones.map((m) => {
          const subject = getSubject(m.subject);
          const isChecked = checked.includes(m.id);
          return (
            <button
              key={m.id}
              onClick={() => toggle(m.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs transition-all ${
                isChecked
                  ? "bg-primary/8 text-primary"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {isChecked ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              ) : (
                <Circle className="h-4 w-4 shrink-0" />
              )}
              <span className={`flex-1 ${isChecked ? "line-through opacity-60" : ""}`}>
                {m.title}
              </span>
              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] ${subject?.color ? `bg-gradient-to-br ${subject.color} text-white` : "bg-muted text-muted-foreground"}`}>
                {m.grade}
              </span>
            </button>
          );
        })}
        {total === 0 && (
          <div className="flex flex-col items-center gap-2 py-6 text-muted-foreground">
            <Sparkles className="h-6 w-6" />
            <p className="text-xs">No milestones yet. Start a lesson plan to earn your first one!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
