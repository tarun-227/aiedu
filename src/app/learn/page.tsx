
"use client";

import { Header } from "@/components/layout/header";
import { LanguageCard } from "@/components/language-card";
import { languageData, type LanguageKey } from "@/lib/learning-content";

const languages = Object.keys(languageData).map(slug => ({
  name: languageData[slug as LanguageKey].name,
  slug,
  description: {
    c: "Low-Level Programming Language",
    python: "High-level, versatile language",
    cpp: "Object-oriented C extension",
    java: "Platform-independent, OOP language",
    rust: "Systems programming language",
  }[slug] || "A programming language",
}));

export default function LearnPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Select a <span className="text-primary">Language</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose a Programming Language to Start your Learning Journey
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {languages.map((lang) => (
            <LanguageCard
              key={lang.slug}
              lang={lang}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
