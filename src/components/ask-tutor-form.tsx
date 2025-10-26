
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, CodeXml, Loader2, Send, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';

export interface Message {
  role: 'user' | 'model';
  content: string;
}

interface AskTutorFormProps {
  messages: Message[];
  isLoadingAi: boolean;
  handleAskAi: (question: string) => void;
  aiGeneratedCode: string | null;
  handleLoadCode: () => void;
}

export function AskTutorForm({
  messages,
  isLoadingAi,
  handleAskAi,
  aiGeneratedCode,
  handleLoadCode,
}: AskTutorFormProps) {
  const [question, setQuestion] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const submitQuestion = () => {
    if (question.trim()) {
      handleAskAi(question);
      setQuestion("");
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitQuestion();
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
           setTimeout(() => {
             viewport.scrollTop = viewport.scrollHeight;
           }, 100);
        }
    }
  }, [messages]);

  return (
    <Card className="flex-1 flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-foreground" />
            <CardTitle>AI Tutor</CardTitle>
        </div>
        {aiGeneratedCode && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="sm" onClick={handleLoadCode} className="h-7 px-2">
                  <CodeXml className="mr-2 h-4 w-4"/> Load Code
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Load generated code into the editor</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-4" style={{minHeight: 0}}>
        <div className="flex-1 flex flex-col rounded-lg border bg-muted/50" style={{minHeight: 0}}>
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="flex flex-col gap-4">
              {messages.map((message, index) => (
                <div key={index} className={cn(
                  "flex items-start gap-3",
                  message.role === 'user' && "justify-end"
                )}>
                  {message.role === 'model' && (
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className='bg-black text-white'><Bot className="w-5 h-5"/></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn(
                    "p-3 rounded-lg max-w-[85%] prose prose-sm dark:prose-invert whitespace-pre-wrap",
                    message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-background"
                  )}>
                    {message.content}
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="w-8 h-8">
                      <AvatarFallback><User className="w-5 h-5"/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoadingAi && (
                <div className="flex items-start gap-3">
                  <Avatar className="w-8 h-8">
                      <AvatarFallback className='bg-black text-white'><Bot className="w-5 h-5"/></AvatarFallback>
                  </Avatar>
                  <div className="p-3 rounded-lg bg-background flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className='text-muted-foreground'>Thinking...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
           <div className="flex-shrink-0 p-2 border-t relative bg-background rounded-b-lg">
              <Textarea
                placeholder="e.g., Explain what a pointer is in C++"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pr-12 resize-none"
                disabled={isLoadingAi}
                rows={1}
              />
              <Button 
                size="icon"
                variant="default"
                className="absolute bottom-4 right-4 h-8 w-8 bg-white hover:bg-gray-100 text-black cursor-default" 
                onClick={submitQuestion}
                disabled={isLoadingAi || !question.trim()}
              >
                {isLoadingAi ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span className="sr-only">Send</span>
              </Button>
           </div>
        </div>
      </CardContent>
    </Card>
  );
}

    
