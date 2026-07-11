"use client";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { SubjectCard } from "@/components/features/subject-card";
import { WorksheetCard } from "@/components/features/worksheet-card";
import { GameCard } from "@/components/features/game-card";
import { LessonPlanCard } from "@/components/features/lesson-plan-card";
import { MilestoneTracker } from "@/components/features/milestone-tracker";
import { subjects, featuredWorksheets, featuredGames, featuredLessons, weeklyMilestones } from "@/lib/curriculum-data";
import { BookOpen, GraduationCap, Sparkles, TrendingUp } from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "worksheets" | "games" | "lessons">("overview");

  const tabs = [
    { id: "overview" as const, label: "Dashboard" },
    { id: "worksheets" as const, label: "Worksheets" },
    { id: "games" as const, label: "Games" },
    { id: "lessons" as const, label: "Lesson Plans" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background via-primary/[0.03] to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_50%)]" />
        <Container className="relative py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Your Complete Homeschool Hub
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Learn, Explore,{" "}
              <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
                Grow
              </span>
            </h1>
            <p className="mx-auto mb-8 max-w-lg text-base text-muted-foreground leading-relaxed">
              Everything you need to homeschool with confidence — standards-aligned worksheets,
              engaging learning games, and guided lesson plans designed for parents, by educators.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#subjects"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
              >
                <GraduationCap className="h-4 w-4" />
                Explore Subjects
              </a>
              <a
                href="#dashboard"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-all hover:bg-muted"
              >
                <BookOpen className="h-4 w-4" />
                View Dashboard
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Quick Stats */}
      <Container className="py-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "Subjects", value: subjects.length.toString(), icon: BookOpen, color: "from-blue-500 to-blue-600" },
            { label: "Worksheets", value: featuredWorksheets.length.toString(), icon: TrendingUp, color: "from-emerald-500 to-emerald-600" },
            { label: "Games", value: featuredGames.length.toString(), icon: Sparkles, color: "from-amber-500 to-amber-600" },
            { label: "Lesson Plans", value: featuredLessons.length.toString(), icon: GraduationCap, color: "from-violet-500 to-violet-600" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <div className="mb-2 flex items-center gap-2">
                <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-1.5 text-white`}>
                  <stat.icon className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>

      {/* Subjects Grid */}
      <section id="subjects" className="border-t border-border bg-muted/30">
        <Container className="py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">Subjects</h2>
            <p className="mt-1 text-sm text-muted-foreground">Pick a subject to explore worksheets, games, and lesson plans</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {subjects.map((s) => (
              <SubjectCard key={s.id} subject={s} href={`/subjects/${s.id}`} />
            ))}
          </div>
        </Container>
      </section>

      {/* Dashboard Section */}
      <section id="dashboard" className="border-t border-border">
        <Container className="py-12">
          {/* Tabs */}
          <div className="mb-8 flex items-center gap-1 rounded-xl border border-border bg-card p-1 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">Featured Worksheets</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {featuredWorksheets.slice(0, 4).map((w) => (
                      <WorksheetCard key={w.id} worksheet={w} />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">Learning Games</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {featuredGames.slice(0, 4).map((g) => (
                      <GameCard key={g.id} game={g} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <MilestoneTracker milestones={weeklyMilestones} />
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="mb-3 text-sm font-semibold text-foreground">Today&apos;s Schedule</h3>
                  <div className="space-y-2">
                    {[
                      { time: "9:00 AM", subject: "Math", activity: "Multiplication drills" },
                      { time: "10:00 AM", subject: "Reading", activity: "Comprehension quiz" },
                      { time: "11:00 AM", subject: "Science", activity: "Lab worksheet" },
                      { time: "1:00 PM", subject: "History", activity: "Timeline game" },
                    ].map((item) => (
                      <div key={item.time} className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2">
                        <span className="shrink-0 text-[10px] font-medium text-muted-foreground">{item.time}</span>
                        <span className="h-4 w-px bg-border" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium text-foreground">{item.subject}</div>
                          <div className="text-[10px] text-muted-foreground truncate">{item.activity}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "worksheets" && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">All Worksheets</h3>
                <p className="text-sm text-muted-foreground">Browse and download printable worksheets by subject</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredWorksheets.map((w) => (
                  <WorksheetCard key={w.id} worksheet={w} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "games" && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">Learning Games</h3>
                <p className="text-sm text-muted-foreground">Interactive games that make learning fun</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredGames.map((g) => (
                  <GameCard key={g.id} game={g} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "lessons" && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">Guided Lesson Plans</h3>
                <p className="text-sm text-muted-foreground">Step-by-step lesson plans with objectives, materials, and assessments</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredLessons.map((l) => (
                  <LessonPlanCard key={l.id} lesson={l} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-border bg-gradient-to-b from-background to-primary/[0.03]">
        <Container className="py-16 text-center">
          <h2 className="mb-3 text-2xl font-bold text-foreground">Ready to start learning?</h2>
          <p className="mx-auto mb-6 max-w-md text-sm text-muted-foreground">
            BuildingKit Homeschool gives you everything you need to provide a complete,
            engaging education at home — all in one place.
          </p>
          <a
            href="#subjects"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
          >
            <Sparkles className="h-4 w-4" />
            Get Started
          </a>
        </Container>
      </section>
    </div>
  );
}
