
"use client";

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Code, Terminal } from 'lucide-react';
import { languageData, topicsData, learningContent } from '@/lib/learning-content';
import type { LanguageKey } from '@/lib/learning-content';
import { Card, CardContent } from '@/components/ui/card';

type TopicKey = keyof typeof learningContent[LanguageKey];

function getTopicNeighbors(language: LanguageKey, currentTopic: TopicKey) {
  const allTopics = [
    ...topicsData.beginner,
    ...topicsData.intermediate,
    ...topicsData.advanced,
    ...topicsData.expert
  ];
  
  const currentIndex = allTopics.findIndex(t => t.slug === currentTopic);
  
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;

  return {
    prev: prevTopic ? { ...prevTopic, href: `/learn/${language}/${prevTopic.slug}` } : null,
    next: nextTopic ? { ...nextTopic, href: `/learn/${language}/${nextTopic.slug}` } : null
  };
}

export default function TopicPage() {
  const params = useParams();
  const langSlug = params.language as string;
  const topicSlug = params.topic as string;

  if (!languageData[langSlug as LanguageKey] || !learningContent[langSlug as LanguageKey]?.[topicSlug as TopicKey]) {
    notFound();
  }

  const language = languageData[langSlug as LanguageKey];
  const content = learningContent[langSlug as LanguageKey][topicSlug as TopicKey];
  const { prev, next } = getTopicNeighbors(langSlug as LanguageKey, topicSlug as TopicKey);
  
  const encodedCode = encodeURIComponent(content.example);
  const tryInEditorLink = `/coding?lang=${langSlug}&code=${encodedCode}`;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <Link href={`/learn/${langSlug}`} className="text-sm text-primary hover:underline flex items-center gap-2 mb-4">
               <ArrowLeft className="w-4 h-4" />
               Back to {language.name} Topics
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              {content.title}
            </h1>
          </div>

          <div>
            <div className="prose prose-base dark:prose-invert max-w-none text-foreground/90 prose-h3:text-foreground/90 prose-h3:font-semibold prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:text-primary prose-code:font-medium mb-12">
                {content.explanation.map((section, index) => (
                    <div key={index} className="mb-8">
                        <h3 className="text-xl font-bold text-primary mb-2">{section.subheading}</h3>
                        {section.content.map((item, itemIndex) => (
                          item.type === 'paragraph' ? (
                            <div key={itemIndex} dangerouslySetInnerHTML={{ __html: item.value }} className="mb-4" />
                          ) : (
                            <div key={itemIndex} className="mb-4 rounded-lg overflow-hidden">
                              <SyntaxHighlighter 
                                language={langSlug} 
                                style={vscDarkPlus}
                                customStyle={{
                                    margin: 0,
                                    padding: '1rem',
                                    fontSize: '0.875rem',
                                    borderRadius: '0.5rem'
                                }}
                                codeTagProps={{
                                    style: {
                                        fontFamily: 'var(--font-mono)'
                                    }
                                }}
                              >
                                {item.value}
                              </SyntaxHighlighter>
                            </div>
                          )
                        ))}
                    </div>
                ))}
            </div>

            <div className="mb-12">
                  <div className="flex flex-row items-center justify-between bg-[#2d2d2d] text-white px-4 py-2 rounded-t-lg">
                      <div className="flex items-center gap-2">
                          <Terminal className="w-5 h-5" />
                          <h3 className="text-base font-semibold">Example Code</h3>
                      </div>
                      <Link href={tryInEditorLink}>
                          <Button variant="secondary" size="sm" className="bg-primary/10 text-primary-foreground hover:bg-primary/20 h-8">
                              <Code className="mr-2 h-4 w-4" />
                              Try in Editor
                          </Button>
                      </Link>
                  </div>
                  <SyntaxHighlighter 
                      language={langSlug} 
                      style={vscDarkPlus}
                      customStyle={{
                          margin: 0,
                          borderBottomLeftRadius: '0.5rem',
                          borderBottomRightRadius: '0.5rem',
                          padding: '1rem',
                          fontSize: '0.875rem',
                      }}
                      codeTagProps={{
                          style: {
                              fontFamily: 'var(--font-mono)'
                          }
                      }}
                  >
                      {content.example}
                  </SyntaxHighlighter>
              </div>
          </div>

          <div className="flex justify-between items-center mt-16">
            {prev ? (
              <Link href={prev.href}>
                 <Button variant="outline">
                   <ArrowLeft className="mr-2 h-4 w-4" /> Previous: {prev.title}
                 </Button>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={next.href}>
                 <Button variant="outline">
                   Next: {next.title} <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              </Link>
            ) : <div />}
          </div>

        </div>
      </main>
    </div>
  );
}
