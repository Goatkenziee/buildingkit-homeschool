"use client";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Worksheet } from "@/types/curriculum";
import { getSubject } from "@/lib/curriculum-data";
import { FileText, Download, Eye } from "lucide-react";

const difficultyColors = {
  beginner: "success",
  intermediate: "warning",
  advanced: "destructive",
} as const;

export function WorksheetCard({ worksheet }: { worksheet: Worksheet }) {
  const subject = getSubject(worksheet.subject);
  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardContent className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <div className={`rounded-lg bg-gradient-to-br ${subject?.color || "from-gray-500 to-gray-600"} p-2 text-white`}>
            <FileText className="h-4 w-4" />
          </div>
          <Badge tone={difficultyColors[worksheet.difficulty]}>
            {worksheet.difficulty}
          </Badge>
        </div>
        <h3 className="mb-1 font-semibold text-foreground">{worksheet.title}</h3>
        <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{worksheet.description}</p>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {worksheet.topics.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>Grade {worksheet.grade}</span>
          <span>•</span>
          <span>{worksheet.pageCount} pages</span>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 px-5 pb-4">
        <Button size="sm" variant="default" className="gap-1.5 text-xs">
          <Eye className="h-3.5 w-3.5" /> Preview
        </Button>
        <Button size="sm" variant="outline" className="gap-1.5 text-xs">
          <Download className="h-3.5 w-3.5" /> PDF
        </Button>
      </CardFooter>
    </Card>
  );
}
