"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, BookOpen, ArrowRight, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const motivationalQuotes = [
  "The best way to predict the future is to create it.",
  "Code is like humor. When you have to explain it, it’s bad.",
  "The only way to do great work is to love what you do.",
  "Talk is cheap. Show me the code.",
  "Programs must be written for people to read, and only incidentally for machines to execute.",
];

const languageSlugs: Record<string, string> = {
  C: "c",
  Python: "python",
  "C++": "cpp",
  Java: "java",
  Rust: "rust",
};

const languages = Object.keys(languageSlugs);

export default function Home() {
  const [quote, setQuote] = useState<string>("");
  const [learningLanguage, setLearningLanguage] = useState<string | null>(null);

  useEffect(() => {
    // Pick random quote
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);

    // Safely read from localStorage
    if (typeof window !== "undefined") {
      let lastSelected = localStorage.getItem("selectedLanguage");

      if (!lastSelected || !languages.includes(lastSelected)) {
        lastSelected = languages[0]; // default to first language
        localStorage.setItem("selectedLanguage", lastSelected);
      }

      setLearningLanguage(lastSelected);

      // Update state if localStorage changes in another tab
      const handleStorageChange = () => {
        const storedLang = localStorage.getItem("selectedLanguage");
        if (storedLang && languages.includes(storedLang)) {
          setLearningLanguage(storedLang);
        }
      };

      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    setLearningLanguage(lang);
    localStorage.setItem("selectedLanguage", lang);
  };

  const continueLearningLink = learningLanguage
    ? `/learn/${languageSlugs[learningLanguage]}`
    : "/learn";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Ready to start learning?
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {quote ? `“${quote}”` : "Continue your coding journey."}
            </p>
          </div>

          {/* Cards Section */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Continue Learning */}
            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-3 rounded-full">
                    <BookOpen className="w-6 h-6 text-foreground" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    Continue Learning
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <CardDescription>
                  Jump back into your last lesson or select a new language to start.
                </CardDescription>
                <div className="pt-6 flex gap-2">
                  <Link href={continueLearningLink} className="flex-1">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/80">
                      {learningLanguage
                        ? `Continue with ${learningLanguage}`
                        : "Go to Lessons"}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>

                  {/* Language Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="shrink-0">
                        <ChevronDown className="h-5 w-5" />
                        <span className="sr-only">Change Language</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {languages.map((lang) => (
                        <DropdownMenuItem
                          key={lang}
                          onClick={() => handleLanguageChange(lang)}
                        >
                          {lang}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>

            {/* Ask the Tutor */}
            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-3 rounded-full">
                    <Lightbulb className="w-6 h-6 text-foreground" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    Ask the Tutor
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <CardDescription>
                  Have a specific coding question? Get instant help from our AI tutor.
                </CardDescription>
                <div className="pt-6">
                  <Link href="/coding" className="w-full">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/80">
                      Ask the Tutor
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
