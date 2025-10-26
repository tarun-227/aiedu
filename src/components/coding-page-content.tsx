
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams } from 'next/navigation';
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Maximize, Play, Loader2, Minimize, XCircle, Copy, Code, Terminal } from "lucide-react";
import { MonacoEditor, MonacoEditorRef } from "@/components/monaco-editor";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { askTheTutor } from "@/ai/flows/ask-the-tutor";
import { executeCode } from "@/ai/flows/execute-code";
import { AskTutorForm, type Message } from "@/components/ask-tutor-form";

const languages = [
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "rust", label: "Rust" },
];

const defaultCode = {
    cpp: `// Welcome to the C++ Variables challenge!
// Declare an integer variable 'myNumber' and assign it the value 42.
// Then, print it to the console.

#include <iostream>

int main() {
    // Your code here
    int myNumber = 42;
    std::cout << myNumber;
    return 0;
}`,
    c: `// Welcome to the C Hello World challenge!
// Print "Hello, World!" to the console.

#include <stdio.h>

int main() {
    // Your code here
    printf("Hello, World!");
    return 0;
}`,
    python: `# Welcome to the Python Hello World challenge!
# Print "Hello, World!" to the console.

# Your code here
print("Hello, World!")
`,
    java: `// Welcome to the Java Hello World challenge!
// Print "Hello, World!" to the console.

class Main {
    public static void main(String[] args) {
        // Your code here
        System.out.println("Hello, World!");
    }
}
`,
    rust: `// Welcome to the Rust Hello World challenge!
// Print "Hello, World!" to the console.

fn main() {
    // Your code here
    println!("Hello, World!");
}
`,
}

type LanguageKey = keyof typeof defaultCode;

export default function CodingPageContent() {
  const searchParams = useSearchParams();
  const initialLanguage = searchParams.get('lang') as LanguageKey | null;
  const initialCode = searchParams.get('code');

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>(initialLanguage || "cpp");
  const [code, setCode] = useState(initialCode ? decodeURIComponent(initialCode) : defaultCode[initialLanguage || "cpp"]);
  const [output, setOutput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Ask me a question about your code or a general programming concept." }
  ]);
  const [aiGeneratedCode, setAiGeneratedCode] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiPanelWidth, setAiPanelWidth] = useState(33); // Initial width in percentage
  const [activeTab, setActiveTab] = useState<'editor' | 'output'>('editor');
  const isResizingHorizontally = useRef(false);
  
  const { toast } = useToast();
  const editorRef = useRef<MonacoEditorRef>(null);
  const fullscreenContainerRef = useRef<HTMLDivElement>(null);
  const mainContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const langFromURL = searchParams.get('lang') as LanguageKey;
    const codeFromURL = searchParams.get('code');
    if (langFromURL && languages.some(l => l.value === langFromURL)) {
      setSelectedLanguage(langFromURL);
      setCode(codeFromURL ? decodeURIComponent(codeFromURL) : defaultCode[langFromURL]);
    }
  }, [searchParams]);

  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setCode(defaultCode[lang]);
    setOutput("");
    setActiveTab("editor");
  };

  const handleRunCode = async () => {
    setIsExecuting(true);
    setOutput('');
    setActiveTab('output');

    try {
        const result = await executeCode({ code, language: selectedLanguage });
        setOutput(result.output);
    } catch (error) {
        console.error("Execution Error:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        setOutput(`Error executing code: ${errorMessage}`);
        toast({
            title: "Execution Error",
            description: "Could not execute the code. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsExecuting(false);
    }
  };
  
  const handleToggleFullscreen = () => {
    const elem = fullscreenContainerRef.current;
    if (!elem) return;

    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleCopyCode = () => {
    if (editorRef.current) {
        editorRef.current.trigger('copy');
        toast({ title: "Code copied to clipboard." });
    }
  }

  const handleAskAi = async (question: string) => {
    if (!question.trim()) return;
    setIsLoadingAi(true);
    setAiGeneratedCode(null);

    const newMessages: Message[] = [...messages, { role: 'user', content: question }];
    setMessages(newMessages);

    try {
        const response = await askTheTutor({ question, language: selectedLanguage });
        setMessages([...newMessages, { role: 'model', content: response.answer }]);

        const codeBlockRegex = /```[\s\S]*?```/g;
        const matches = response.answer.match(codeBlockRegex);
        if (matches) {
            const firstCodeBlock = matches[0];
            const codeInside = firstCodeBlock.replace(/```[a-z]*\n/,'').replace(/\n```/,'');
            setAiGeneratedCode(codeInside);
        }
    } catch (error) {
        console.error("AI Error:", error);
        setMessages([...newMessages, { role: 'model', content: "Sorry, I encountered an error. Please try again." }]);
        toast({
            title: "AI Error",
            description: "Could not get a response from the AI tutor. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsLoadingAi(false);
    }
  };

  const handleLoadCode = () => {
    if(aiGeneratedCode) {
        setCode(aiGeneratedCode);
        setActiveTab('editor');
        toast({ title: "Code loaded into editor." });
    }
  }

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const startResizingHorizontal = useCallback((e: React.MouseEvent) => {
    isResizingHorizontally.current = true;
    e.preventDefault();
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  const stopResizing = useCallback(() => {
    isResizingHorizontally.current = false;
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizingHorizontally.current && mainContainerRef.current) {
      const containerRect = mainContainerRef.current.getBoundingClientRect();
      const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      const minWidth = 25; // %
      const maxWidth = 60; // %
      if (newWidth > minWidth && newWidth < maxWidth) {
        setAiPanelWidth(newWidth);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);

  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <div ref={mainContainerRef} className="flex-1 flex gap-4 p-4 overflow-hidden">
          {/* AI Tutor */}
          <div style={{ width: `${aiPanelWidth}%` }} className="flex flex-col h-full min-w-[320px]">
              <AskTutorForm 
                messages={messages}
                isLoadingAi={isLoadingAi}
                handleAskAi={handleAskAi}
                aiGeneratedCode={aiGeneratedCode}
                handleLoadCode={handleLoadCode}
              />
          </div>
          
          <div
            className="w-2 cursor-col-resize flex items-center justify-center group relative -ml-2 -mr-2"
            onMouseDown={startResizingHorizontal}
          >
             <div className={cn(
               "w-0.5 h-full bg-border group-hover:bg-primary transition-colors",
               isResizingHorizontally.current && "bg-primary"
             )} />
          </div>

          {/* Coding Environment */}
          <div className="flex flex-col h-full flex-1" ref={fullscreenContainerRef}>
            <Card className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg">
                <div className="bg-[#1e1e1e] p-2 flex justify-between items-center text-white rounded-t-lg border-b border-gray-700">
                    <div className="flex items-center gap-1">
                        <Button 
                            variant={activeTab === 'editor' ? 'secondary' : 'ghost'} 
                            size="sm"
                            className={cn(
                                "h-8 text-xs px-3",
                                activeTab === 'editor' ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                            onClick={() => setActiveTab('editor')}
                        >
                            <Code className="mr-2 h-4 w-4" />
                            Editor
                        </Button>
                        <Button 
                            variant={activeTab === 'output' ? 'secondary' : 'ghost'} 
                            size="sm"
                            className={cn(
                                "h-8 text-xs px-3",
                                activeTab === 'output' ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                            onClick={() => setActiveTab('output')}
                        >
                            <Terminal className="mr-2 h-4 w-4" />
                            Output
                        </Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} value={selectedLanguage}>
                          <SelectTrigger className="w-32 h-8 bg-[#2d2d2d] border-[#2d2d2d] text-white focus:ring-white/50 text-xs">
                              <SelectValue placeholder="Language" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#1e1e1e] text-white border-gray-700">
                              {languages.map((lang) => (
                              <SelectItem key={lang.value} value={lang.value} className="focus:bg-white/10 focus:text-white">
                                  {lang.label}
                              </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-8 w-8" onClick={handleCopyCode}>
                                  <Copy className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Copy Code</p>
                            </TooltipContent>
                        </Tooltip>
                         <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="secondary" size="sm" className="bg-green-500 text-white hover:bg-green-600 h-8 px-3" onClick={handleRunCode} disabled={isExecuting}>
                                  {isExecuting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                                  Run
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Run Code</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={handleToggleFullscreen}>
                                  {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </div>
              <div className="flex-1 relative" style={{minHeight: 0}}>
                <div className={cn("h-full", activeTab !== 'editor' && "hidden")}>
                  <MonacoEditor 
                      ref={editorRef}
                      language={selectedLanguage}
                      value={code}
                      onChange={(value) => setCode(value || "")}
                      options={{ 
                        theme: 'vs-dark', 
                        minimap: { enabled: false } 
                      }}
                  />
                </div>
                <div className={cn("h-full flex flex-col text-white", activeTab !== 'output' && "hidden")}>
                    <div className="p-2 border-b border-gray-700 flex justify-between items-center">
                        <h3 className="text-sm font-semibold">Output</h3>
                         <Button variant="ghost" size="sm" onClick={() => setOutput("")} className="text-white hover:bg-white/10 h-7">
                            <XCircle className="mr-2 h-4 w-4" /> Clear
                         </Button>
                    </div>
                    <div className="flex-1 p-4 font-mono text-sm overflow-auto">
                      {isExecuting ? (
                         <div className="flex items-center gap-2">
                           <Loader2 className="h-4 w-4 animate-spin" />
                           <span>Executing...</span>
                         </div>
                      ) : output ? <pre>{output}</pre> : <span className="text-gray-500">Click &quot;Run&quot; to see the output.</span>}
                    </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
 
