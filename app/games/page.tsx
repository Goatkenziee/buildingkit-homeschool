"use client";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { GameCard } from "@/components/features/game-card";
import { featuredGames, subjects } from "@/lib/curriculum-data";
import { PageHeader } from "@/components/layout/page-header";
import { Search, Filter } from "lucide-react";

const gameTypes = [
  { value: "all", label: "All Types" },
  { value: "quiz", label: "Quizzes" },
  { value: "flashcard", label: "Flashcards" },
  { value: "puzzle", label: "Puzzles" },
  { value: "interactive", label: "Interactive" },
];

export default function GamesPage() {
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = featuredGames.filter((g) => {
    const matchesSearch = g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.description.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = subjectFilter === "all" || g.subject === subjectFilter;
    const matchesType = typeFilter === "all" || g.type === typeFilter;
    return matchesSearch && matchesSubject && matchesType;
  });

  return (
    <Container className="py-8">
      <PageHeader
        title="Learning Games"
        description="Interactive games that make learning fun and engaging"
      />

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="h-9 rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-9 rounded-lg border border-border bg-card px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {gameTypes.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <Search className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No games match your filters</p>
        </div>
      )}
    </Container>
  );
}
