'use client';

import { useChat } from 'ai/react';
import { Send, Loader2, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from '@/components/chat-message';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function CopilotPage() {
  const router = useRouter();
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
  });
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  useEffect(() => {
    if (messages.length > 0) {
      setHasStarted(true);
    }
  }, [messages]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-muted/40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="h-9 w-9"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-600">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">Viva Insights Copilot</h1>
                <p className="text-sm text-muted-foreground">AI-powered insights assistant</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 container mx-auto flex flex-col max-w-4xl px-4">
        <ScrollArea ref={scrollAreaRef} className="flex-1 py-6">
          {!hasStarted ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-4 py-12">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 mb-6 shadow-lg">
                <Sparkles className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-3">Welcome to Viva Insights Copilot</h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
                Your AI-powered assistant for workplace analytics. Ask me anything about AI adoption, 
                productivity patterns, collaboration metrics, and organizational insights.
              </p>
              
              <div className="w-full max-w-2xl space-y-4">
                <p className="text-sm font-medium text-muted-foreground text-left">
                  Suggested questions:
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: 'AI Adoption Trends',
                      question: 'What are the key AI adoption trends in our organization?',
                    },
                    {
                      title: 'Collaboration Insights',
                      question: 'How can we improve collaboration across departments?',
                    },
                    {
                      title: 'Department Performance',
                      question: 'Show me insights on department performance and productivity.',
                    },
                    {
                      title: 'ROI Analysis',
                      question: 'What is the ROI of our AI tool investments?',
                    },
                  ].map((item, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        const syntheticEvent = {
                          preventDefault: () => {},
                        } as React.FormEvent<HTMLFormElement>;
                        handleInputChange({
                          target: { value: item.question },
                        } as React.ChangeEvent<HTMLInputElement>);
                        setTimeout(() => handleSubmit(syntheticEvent), 100);
                      }}
                      className="text-left p-4 border rounded-xl hover:bg-muted hover:border-primary/50 transition-all group"
                    >
                      <h3 className="font-medium mb-1 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.question}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-full bg-primary/10">
                    <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  </div>
                  <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-3">
                    <span className="text-sm text-muted-foreground">Analyzing your question...</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        {/* Input Area */}
        <div className="py-6 border-t bg-background">
          <form onSubmit={handleFormSubmit} className="flex gap-3">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask about your workplace insights..."
              className="flex-1 h-12 text-base"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="lg"
              disabled={isLoading || !input.trim()}
              className="h-12 px-6"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Send
                </>
              )}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            AI can make mistakes. Please verify important information with your data sources.
          </p>
        </div>
      </div>
    </div>
  );
}
