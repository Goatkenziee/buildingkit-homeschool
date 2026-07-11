import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/toast";
import { Home, BookOpen, Gamepad2, ClipboardList } from "lucide-react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildingKit Homeschool",
  description: "Complete homeschool hub — worksheets, games, and guided lesson plans for parents",
};

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/worksheets", label: "Worksheets", icon: ClipboardList },
  { href: "/games", label: "Games", icon: Gamepad2 },
  { href: "/lesson-plans", label: "Lesson Plans", icon: BookOpen },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ToastProvider>
          <div className="flex min-h-screen flex-col">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
              <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">
                    B
                  </div>
                  <span>BuildingKit<span className="text-primary">Homeschool</span></span>
                </Link>
                <nav className="flex items-center gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <link.icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{link.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </header>

            {/* Main */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="border-t border-border bg-muted/30">
              <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 text-xs text-muted-foreground">
                <span>© 2026 BuildingKit Homeschool</span>
                <span>Empowering parents to educate at home</span>
              </div>
            </footer>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
