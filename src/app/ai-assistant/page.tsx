'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { usePetCare } from '@/context/PetCareContext';
import { calculateAge } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Bot, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  Info, 
  User, 
  CornerDownLeft, 
  HelpCircle 
} from 'lucide-react';
import Link from 'next/link';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const SUGGESTIONS = [
  'Why is my dog scratching so much?',
  'What human foods are safe for dogs?',
  'When is my next vaccination due?',
  'My pet isn’t eating today.',
  'How often should I groom a Persian cat?',
  'What should I do if my pet is vomiting?',
];

function AiAssistantContent() {
  const { activePet } = usePetCare();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('prompt') || '';

  const [input, setInput] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: `Hi! I’m PetCare AI 🐾\n\nTell me what’s happening with ${activePet?.name || 'your pet'} and I’ll help you understand the next steps, nutrition guidance, or preventive care.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const petContext = activePet
        ? {
            name: activePet.name,
            species: activePet.species,
            breed: activePet.breed,
            age: calculateAge(activePet.date_of_birth).text,
            weight: activePet.weight,
            allergies: activePet.allergies,
            existing_conditions: activePet.existing_conditions,
          }
        : undefined;

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, petContext }),
      });

      const data = await res.json();
      const aiReply = data?.reply || 'I am having trouble connecting right now. Please consult your veterinarian for immediate advice.';

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: 'I apologize, but I could not process your request at this moment. If this is an emergency, please visit the Emergency Care section immediately.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col h-[calc(100vh-6.5rem)] space-y-3">
        {/* Header with Pet Context Indicator & Emergency Warning */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🐾</span>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                PetCare AI Assistant
              </h1>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Personalized wellness triage & educational veterinary guidance.
            </p>
          </div>

          {/* Pet Context Pill (Section 31) */}
          {activePet && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Context: <strong>{activePet.name}</strong> ({activePet.breed} • {calculateAge(activePet.date_of_birth).text})</span>
            </div>
          )}
        </div>

        {/* Emergency Alert Banner */}
        <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-400">
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
            <span>Severe bleeding, collapse, or poisoning?</span>
          </div>
          <Link
            href="/emergency"
            className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0"
          >
            Emergency Hub
          </Link>
        </div>

        {/* Chat History Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto glass-panel rounded-3xl p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-2xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white dark:bg-emerald-600'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-4 rounded-3xl text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tl-none'
                }`}
              >
                {msg.text}
                <span className={`block text-[10px] mt-2 ${msg.sender === 'user' ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400 font-medium'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Animation */}
          {loading && (
            <div className="flex gap-3 max-w-md mr-auto animate-fade-in">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3.5 px-4 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-none flex items-center gap-1.5 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="text-[11px] text-slate-500 dark:text-slate-400 ml-1 font-medium">PetCare AI is thinking...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompts Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-500" /> Ideas:
          </span>
          {SUGGESTIONS.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(suggestion)}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-emerald-600 hover:border-emerald-400 text-[11px] font-medium shrink-0 transition-all hover:scale-105 shadow-xs"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative shrink-0"
        >
          <input
            type="text"
            placeholder={`Ask PetCare AI anything about ${activePet?.name || 'your pet'}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="w-full pl-4 pr-12 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-all disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[10px] text-center text-slate-600 dark:text-slate-400 font-medium shrink-0">
          Educational guidance only. Does not replace professional veterinary examination or diagnosis.
        </p>
      </div>
    </div>
  );
}

export default function AiAssistantPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
      </div>
    }>
      <AiAssistantContent />
    </Suspense>
  );
}
