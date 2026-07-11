"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectInfo } from "@/types/curriculum";
import * as LucideIcons from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: LucideIcons.Calculator,
  "book-open": LucideIcons.BookOpen,
  flask: LucideIcons.FlaskConical,
  globe: LucideIcons.Globe,
  "pen-tool": LucideIcons.PenTool,
  palette: LucideIcons.Palette,
  music: LucideIcons.Music,
};

export function SubjectCard({ subject, href }: { subject: SubjectInfo; href: string }) {
  const Icon = iconMap[subject.icon] || LucideIcons.Book;
  return (
    <a href={href} className="group block">
      <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
        <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-[0.07]`} />
        <CardContent className="relative p-5">
          <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${subject.color} text-white`}>
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary transition-colors">
            {subject.label}
          </h3>
          <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{subject.description}</p>
          <div className="flex items-center gap-2">
            <Badge tone="outline" className="text-[10px]">{subject.gradeRange}</Badge>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
