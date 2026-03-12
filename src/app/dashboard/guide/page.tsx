'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BrainCircuit, Send, User, Bot, Loader2, Sparkles } from 'lucide-react';
import { lguHrPolicyGuide } from '@/ai/flows/lgu-hr-policy-guide-flow';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function GuidePage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your LGU HR AI Guide. How can I help you with policies or procedures today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await lguHrPolicyGuide({ question: userMessage });
      setMessages(prev => [...prev, { role: 'assistant', content: result.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error. Please try again or contact HR directly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline flex items-center gap-3">
          AI Policy Guide <Sparkles className="h-6 w-6 text-accent" />
        </h1>
        <p className="text-muted-foreground mt-1">Get instant answers to your HR policy and procedure questions.</p>
      </div>

      <Card className="flex-1 flex flex-col shadow-xl border-none overflow-hidden min-h-[500px]">
        <CardHeader className="bg-primary text-white border-b-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <BrainCircuit className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="font-headline text-lg">LGU Knowledge Base</CardTitle>
              <CardDescription className="text-white/70">Powered by HR AI</CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 p-0 flex flex-col overflow-hidden bg-[rgba(236,243,247,0.3)]">
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center border shadow-sm ${m.role === 'user' ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
                      {m.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                    </div>
                    <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-foreground rounded-tl-none border'}`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center border bg-white text-primary">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white border flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="text-sm text-muted-foreground italic">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="p-6 border-t bg-white">
          <div className="flex w-full items-center gap-3">
            <Input 
              placeholder="Ask about sick leaves, attendance policies, or GSIS benefits..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 h-12 bg-background border-2 focus-visible:ring-primary text-base"
              disabled={isLoading}
            />
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim()}
              className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg shrink-0"
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            </Button>
          </div>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button variant="outline" className="h-auto py-3 px-4 flex flex-col items-start gap-1 text-left border-muted-foreground/20 hover:border-primary/50 transition-colors" onClick={() => setInput("How many days of sick leave can I earn per year?")}>
          <span className="text-xs font-bold text-primary uppercase">Earned Credits</span>
          <span className="text-sm">Sick leave earning policy?</span>
        </Button>
        <Button variant="outline" className="h-auto py-3 px-4 flex flex-col items-start gap-1 text-left border-muted-foreground/20 hover:border-primary/50 transition-colors" onClick={() => setInput("What is the grace period for morning attendance?")}>
          <span className="text-xs font-bold text-primary uppercase">Attendance</span>
          <span className="text-sm">What is the morning grace period?</span>
        </Button>
        <Button variant="outline" className="h-auto py-3 px-4 flex flex-col items-start gap-1 text-left border-muted-foreground/20 hover:border-primary/50 transition-colors" onClick={() => setInput("How do I apply for a terminal leave?")}>
          <span className="text-xs font-bold text-primary uppercase">Resignation</span>
          <span className="text-sm">How to apply for terminal leave?</span>
        </Button>
      </div>
    </div>
  );
}