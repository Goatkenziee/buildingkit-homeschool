"use client";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Game } from "@/types/curriculum";
import { getSubject } from "@/lib/curriculum-data";
import { Gamepad2, Clock, Sparkles } from "lucide-react";

const typeIcons: Record<string, string> = {
  quiz: "🎯",
  flashcard: "🃏",
  puzzle: "🧩",
  interactive: "🎮",
};

export function GameCard({ game }: { game: Game }) {
  const subject = getSubject(game.subject);
  return (
    <Card className="transition-all duration-200 hover:shadow-md group">
      <CardContent className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <div className={`rounded-lg bg-gradient-to-br ${subject?.color || "from-gray-500 to-gray-600"} p-2 text-lg`}>
            {typeIcons[game.type] || "🎮"}
          </div>
          <Badge tone="default" className="text-[10px]">{game.type}</Badge>
        </div>
        <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary transition-colors">{game.title}</h3>
        <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{game.description}</p>
        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>{game.duration}</span>
          <span className="text-border">•</span>
          <span>Grade {game.grade}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {game.skills.slice(0, 3).map((s) => (
            <span key={s} className="rounded-full bg-primary/8 px-2 py-0.5 text-[10px] text-primary">
              {s}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="px-5 pb-4">
        <Button size="sm" className="w-full gap-1.5 text-xs">
          <Sparkles className="h-3.5 w-3.5" /> Play Now
        </Button>
      </CardFooter>
    </Card>
  );
}
