import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, ArrowRight, User, HelpCircle, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function CopilotChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-1",
      sender: "user",
      text: "Is this elevation project eligible under HMGP, and does the BCA hold up?",
      timestamp: new Date(Date.now() - 3600 * 1000).toLocaleTimeString(),
    },
    {
      id: "initial-2",
      sender: "ai",
      text: "Eligible. The structure sits in Zone AE with two substantiated loss events. The BCA returns a BCR of 2.4 using OMB Circular A-94 discounting — above the 1.0 threshold. One gap: the elevation certificate on file predates the current effective FIRM. I've drafted the documentation request.",
      timestamp: new Date(Date.now() - 3500 * 1000).toLocaleTimeString(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const sampleQuestions = [
    "Explain OMB Circular A-94 discounting rules.",
    "Draft a HMGP elevation project narrative.",
    "How does the GIS Agent calculate Base Flood Elevations?",
    "What are the six kinds of intelligence on Auxera?",
  ];

  const scrollToBottom = () => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/ask-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from server API.");
      }

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.response || "No valid response was retrieved.",
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage("Network error connecting to Copilot API. Showing mock response.");
      
      // Fallback response inside client if API fails
      setTimeout(() => {
        const fallbackMsg: ChatMessage = {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: `[Fallback Mode] I understand you are interested in "${textToSend}". 
          
Auxera's integrated engines combine FEMA rules with local hydrological maps to analyze projects. 

If this were active, our Policy and Financial Agents would dynamically scan state eligibility guidelines and run a comprehensive BCR check.

Would you like to try our presets or adjust the values in the BCA Calculator above?`,
          timestamp: new Date().toLocaleTimeString(),
        };
        setMessages((prev) => [...prev, fallbackMsg]);
        setIsLoading(false);
      }, 800);
      return;
    }

    setIsLoading(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <section className="bg-slate-50 py-16 px-6 border-t border-slate-200" id="ai-copilot">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Information Block (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
              <Sparkles size={13} className="text-brand" />
              <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Auxera AI Copilot
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink">
              Meet Auxera Copilot.<br className="hidden sm:inline" />Your intelligence analyst.
            </h2>

            <p className="text-slate-600 leading-relaxed font-normal">
              Ask questions in plain English. Get answers grounded in FEMA policy, local terrain datasets, and engineering studies.
            </p>

            <div className="space-y-3.5">
              <span className="font-mono text-xs font-bold text-slate-400 uppercase block">
                Suggested Scenarios to Ask:
              </span>
              <div className="flex flex-wrap gap-2">
                {sampleQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-sans py-2 px-3.5 rounded-lg text-slate-600 font-medium transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                    id={`sample-question-${idx}`}
                  >
                    <MessageSquare size={12} className="text-brand shrink-0" />
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-l-3 border-amber-500 bg-white shadow-sm rounded-r-xl font-sans text-xs text-slate-600 leading-relaxed">
              <b>Durable Policy Engine</b>: AI reviews, QAs, and generates grant text. Deterministic mathematics engines run the benefit calculations — making every number audit-certified.
            </div>
          </div>

          {/* Chat Panel Box (7 cols) - Matches Screenshot 1/3 dark mockups */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg flex flex-col h-[520px]">
            {/* Session Header */}
            <div className="bg-slate-900 px-5 py-4 flex items-center justify-between border-b border-slate-800 text-white shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-heading font-extrabold text-sm tracking-wide">
                  Auxera Copilot &middot; <span className="text-brand">Session 0147</span>
                </span>
              </div>
              <span className="font-mono text-xs text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded">
                Grounded API Mode
              </span>
            </div>

            {/* Messages Body */}
            <div className="p-6 flex-1 overflow-y-auto space-y-4 bg-slate-50/60" id="copilot-chat-messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  {/* Avatar Icons */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                    msg.sender === "user" ? "bg-brand text-white" : "bg-slate-900 text-brand"
                  }`}>
                    {msg.sender === "user" ? <User size={13} /> : <Sparkles size={13} />}
                  </div>

                  {/* Bubble content */}
                  <div className="space-y-1">
                    <div className={`rounded-2xl p-4 text-xs font-sans leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-brand text-white rounded-tr-none"
                        : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                    <span className={`block text-[10px] font-mono text-slate-400 ${msg.sender === "user" ? "text-right" : ""}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-brand flex items-center justify-center animate-spin">
                    <Sparkles size={13} />
                  </div>
                  <div className="bg-white text-slate-400 border border-slate-200 rounded-2xl rounded-tl-none p-4 text-xs font-sans flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="inline-block w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="inline-block w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    Analyzing policy parameters...
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-700 rounded-xl border border-red-200 font-sans text-xs flex items-center gap-2">
                  <AlertCircle size={14} className="shrink-0" />
                  {errorMessage}
                </div>
              )}
              
              <div ref={chatBottomRef} />
            </div>

            {/* Input Form Footer */}
            <form onSubmit={handleFormSubmit} className="p-4 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                placeholder="Ask about FEMA BRIC eligibility, discount rates, flood mitigation..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 font-sans text-xs outline-none focus:border-brand focus:bg-white focus:ring-1 focus:ring-brand"
                id="copilot-text-input"
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="w-12 h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-brand flex items-center justify-center cursor-pointer transition-colors shrink-0 disabled:bg-slate-100 disabled:text-slate-400"
                id="copilot-send-button"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
