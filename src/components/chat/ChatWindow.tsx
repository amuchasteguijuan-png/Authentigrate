"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatBubble } from "./ChatBubble";
import { SuggestedPrompts } from "./SuggestedPrompts";
import { TypingIndicator } from "./TypingIndicator";
import { pickReply, typingDelayFor } from "@/lib/mockChat";
import { UPSELL_AFTER_TURNS } from "@/data/chatResponses";
import type { ChatMessage } from "@/types";

const STORAGE_KEY = "authentigrate.chat.v1";

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — I'm your AI Cultural Navigator. I'm free to use while you explore. Tell me what's on your mind, or pick a prompt below.",
  createdAt: Date.now(),
};

export function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const userTurns = useMemo(
    () => messages.filter((m) => m.role === "user").length,
    [messages],
  );
  const showUpsell = userTurns >= UPSELL_AFTER_TURNS;

  const handleSend = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setTyping(true);
      const reply = pickReply(text);
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: reply,
            createdAt: Date.now(),
          },
        ]);
        setTyping(false);
      }, typingDelayFor(reply));
    },
    [typing],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleReset = () => {
    setMessages([WELCOME]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const onlyWelcome = messages.length === 1 && messages[0].id === "welcome";

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col md:h-[calc(100dvh-6rem)]">
      <header className="flex items-center justify-between gap-3 border-b border-border/60 bg-primary/5 px-4 py-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            AI Navigator · Free
          </div>
          <h1 className="mt-0.5 text-base font-serif font-semibold leading-tight md:text-lg">
            A cultural companion while you find your human match.
          </h1>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs text-muted-foreground underline-offset-4 hover:underline"
        >
          Clear
        </button>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-5 md:px-6"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-3">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} />
          ))}
          {typing && <TypingIndicator />}
          {showUpsell && (
            <div className="mt-4 rounded-2xl border border-terracotta/30 bg-terracotta/10 p-4 text-sm">
              <p className="font-semibold text-terracotta">
                Ready for a real human navigator?
              </p>
              <p className="mt-1 text-foreground/80">
                I can keep you company, but licensed coaches and therapists on
                Authentigrate can do more. Browse navigators who match your
                situation.
              </p>
              <Button asChild variant="accent" size="sm" className="mt-3">
                <Link href="/">Browse navigators</Link>
              </Button>
            </div>
          )}
          {onlyWelcome && (
            <div className="mt-3">
              <SuggestedPrompts onPick={handleSend} />
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-border/60 bg-background/95 p-3 backdrop-blur md:p-4"
      >
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me what's on your mind..."
            className="flex-1"
            disabled={typing}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || typing}
            aria-label="Send"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Demo chatbot with pre-written replies. No data leaves your device.
        </p>
      </form>
    </div>
  );
}
