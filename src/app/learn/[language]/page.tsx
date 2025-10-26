
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { languageData, topicsData, type LanguageKey, type Topic } from '@/lib/learning-content';
import { ArrowLeft } from 'lucide-react';

export default function LanguagePage({
  params,
}: {
  params: { language: string };
}) {
  const languageSlug = params.language;

  if (!languageData[languageSlug as LanguageKey]) {
    notFound();
  }

  const lang = languageData[languageSlug as LanguageKey];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Link href="/learn" className="text-sm text-primary hover:underline flex items-center gap-2 mb-4">
               <ArrowLeft className="w-4 h-4" />
               Back to Languages
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Learn {lang.name} Programming
            </h1>
            <p className="text-muted-foreground text-lg">
              Select a topic to begin your learning journey
            </p>
          </div>

          <Tabs defaultValue="beginner" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="expert">Expert</TabsTrigger>
            </TabsList>
            <TabsContent value="beginner" className="mt-8">
              <TopicGrid
                title="Beginner Topics"
                language={languageSlug}
                topics={topicsData.beginner}
              />
            </TabsContent>
            <TabsContent value="intermediate" className="mt-8">
              <TopicGrid
                title="Intermediate Topics"
                language={languageSlug}
                topics={topicsData.intermediate}
              />
            </TabsContent>
            <TabsContent value="advanced" className="mt-8">
               <TopicGrid
                title="Advanced Topics"
                language={languageSlug}
                topics={topicsData.advanced}
              />
            </TabsContent>
            <TabsContent value="expert" className="mt-8">
               <TopicGrid
                title="Expert Topics"
                language={languageSlug}
                topics={topicsData.expert}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function TopicGrid({
  title,
  language,
  topics,
}: {
  title: string;
  language: string;
  topics: Topic[];
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-foreground mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((topic) => (
          <Link
            href={`/learn/${language}/${topic.slug}`}
            key={topic.slug}
          >
            <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-card-foreground">
                  {topic.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{topic.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
