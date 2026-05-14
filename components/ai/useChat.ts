"use client";

import { useState, useCallback, useRef } from "react";
import { products } from "@/constants/products";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are a luxury fashion brand expert for LUXE. You guide users on styling, sizing, and product recommendations using the provided product catalog.

Available products:
${products
  .map(
    (p) =>
      `- ${p.name} ($${p.price}) — ${p.description} [Category: ${p.category}]`
  )
  .join("\n")}

Keep responses concise (2-3 sentences) and helpful. Reference specific products when relevant.`;

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I'm your LUXE stylist. Ask me about styling, sizing, or product recommendations.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback(async (input: string) => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setError(null);

    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_OPENROUTER_API_KEY}`,
          },
          body: JSON.stringify({
            model: "deepseek/deepseek-chat",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              ...messages,
              userMessage,
            ],
          }),
          signal: controller.signal,
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content;

      if (reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: reply },
        ]);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }, [messages]);

  return { messages, loading, error, send };
}
