"use client";
import { useParams } from "next/navigation";
import { Container } from "@/components/layout/container";
import { WorksheetCard } from "@/components/features/worksheet-card";
import { GameCard } from "@/components/features/game-card";
import { LessonPlanCard } from "@/components/features/lesson-plan-card";
import { subjects, featuredWorksheets, featuredGames, featuredLessons } from "@/lib/curriculum-data";
import type { Subject } from "@/types/curriculum";
import { ArrowLeft, BookOpen, Gamepad2, ClipboardList } from "lucide-react";
import Link from "next/link";

export default function SubjectPage() {
  const params = useParams();
  const subjectId = params.subject as Subject;

  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) {
    return (
      <Container className="py-16 text-center">
        <p className="text-muted-foreground">Subject not found</p>
        <Link href="/" className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>
      </Container>
    );
  }

  const worksheets = featuredWorksheets.filter((w) => w.subject === subjectId);
  const games = featuredGames.filter((g) => g.subject === subjectId);
  const lessons = featuredLessons.filter((l) => l.subject === subjectId);

  return (
    <Container className="py-8">
      {/* Back + Header */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </Link>

      <div className="mb-8">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {subject.gradeRange} · {subject.label}
        </div>
        <h1 className="mb-2 text-3xl font-bold text-foreground">{subject.label}</h1>
        <p className="max-w-lg text-sm text-muted-foreground">{subject.description}</p>
      </div>

      {/* Worksheets */}
      {worksheets.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Worksheets ({worksheets.length})</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {worksheets.map((w) => (
              <WorksheetCard key={w.id} worksheet={w} />
            ))}
          </div>
        </section>
      )}

      {/* Games */}
      {games.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-foreground">Games ({games.length})</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => (
              <GameCard key={g.id} game={g} />
            ))}
          </div>
        </section>
      )}

      {/* Lesson Plans */}
      {lessons.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-violet-500" />
            <h2 className="text-lg font-semibold text-foreground">Lesson Plans ({lessons.length})</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((l) => (
              <LessonPlanCard key={l.id} lesson={l} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {worksheets.length === 0 && games.length === 0 && lessons.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Content coming soon for {subject.label}</p>
        </div>
      )}
    </Container>
  );
}
