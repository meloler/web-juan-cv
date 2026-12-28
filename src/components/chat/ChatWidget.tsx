"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const QUICK_PROMPTS = [
  "¿Cómo puedes ayudar a una pyme?",
  "¿Qué automatizaciones has creado?",
  "¿En qué roles encajas mejor?",
];

export default function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let assistantContent = "";
      const assistantId = (Date.now() + 1).toString();

      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        assistantContent += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: assistantContent } : m
          )
        );
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "No he podido conectar con el asistente ahora mismo. Puedes escribirme directamente desde el formulario de contacto o por WhatsApp.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Asistente digital de Juan Salán Vila"
          className="flex h-[min(76svh,500px)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0b0e15]/95 shadow-2xl backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="relative size-9 overflow-hidden rounded-full border border-white/20 bg-[#071f3b]">
                <img
                  src="/juan-avatar.jpg"
                  alt="Juan Salán Vila"
                  className="h-full w-full scale-[1.08] object-cover"
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Asistente de Juan
                </h3>
                <p className="text-xs text-[#7dd3fc]">
                  Consultas sobre perfil y proyectos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label="Cerrar asistente"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="space-y-4 pt-3">
                <p className="text-sm leading-relaxed text-[#b8c2d1]">
                  Hola. Soy el asistente digital de Juan Salán Vila. Puedo
                  responderte sobre su experiencia, casos reales o cómo enfoca
                  proyectos de automatización e IA.
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-left text-xs text-[#d4dce8] transition-colors hover:border-[#00b4d8]/50 hover:bg-white/10"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0050aa] text-white"
                      : "border border-white/10 bg-white/[0.05] text-[#e2e8f0]"
                  }`}
                >
                  {m.content || "..."}
                </div>
              </div>
            ))}

            {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs text-[#9aa6b8]">
                  Escribiendo respuesta...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-white/10 bg-white/[0.02] p-3"
          >
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pregunta sobre experiencia o casos..."
                className="h-10 flex-1 rounded-full border border-white/15 bg-[#07090e] px-4 text-sm text-white placeholder:text-[#6f7b8e] outline-none focus:border-[#00b4d8]"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Enviar pregunta"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0050aa] text-white transition-colors hover:bg-[#0060c8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="size-4" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <GlassButton
          material="tinted"
          size="md"
          className="w-10 !px-0 bg-[#0050aa] text-white sm:w-auto sm:!px-5"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir asistente IA de Juan"
        >
          <MessageSquare className="size-4" />
          <span className="hidden sm:inline">Preguntar a Juan IA</span>
        </GlassButton>
      )}
    </div>
  );
}
