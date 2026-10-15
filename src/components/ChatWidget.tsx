import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import {
  Send,
  X,
  RotateCcw,
  Maximize2,
  Minimize2,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Copy,
  Check,
  User,
} from "lucide-react";
import { MicrosoftLogo } from "./icons/MicrosoftIcons";
import { detectLeadIntent } from "../lib/prompt";
import { submitLead } from "../lib/leads";

export interface WidgetMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isLeadCard?: boolean;
  leadSubmitted?: boolean;
  leadRefId?: string;
}

interface ChatWidgetProps {
  apiBase?: string;
  agentName?: string;
  logoUrl?: string;
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onOpenContact?: (subject?: string) => void;
}

const DEFAULT_WELCOME =
  "Hello! I am **Coreenact's Copilot Studio Agent**. How can I assist with your Microsoft Dynamics 365 Business Central implementation, NAV to Cloud migration, EdCore Education ERP, or India GST localization today?";

const SUGGESTED_PROMPTS = [
  "NAV to Business Central migration steps",
  "India GST & real-time e-Invoicing",
  "EdCore Education ERP for colleges & schools",
  "Business Central Essential vs Premium pricing",
  "Schedule ERP Discovery Consultation",
];

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  apiBase = "",
  agentName = "Coreenact Copilot",
  logoUrl = "/copilot-agent-logo.webp",
  isOpen: controlledIsOpen,
  onOpen: controlledOnOpen,
  onClose: controlledOnClose,
  onOpenContact,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const handleOpenWidget = () => {
    if (controlledOnOpen) {
      controlledOnOpen();
    } else {
      setInternalIsOpen(true);
    }
  };

  const handleCloseWidget = () => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalIsOpen(false);
    }
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<WidgetMessage[]>([
    {
      id: "welcome-msg",
      role: "assistant",
      content: DEFAULT_WELCOME,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // In-chat consultation request form state (without exposing any leads list to the user)
  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  const handleReset = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: DEFAULT_WELCOME,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const triggerConsultationCard = () => {
    const cardMsg: WidgetMessage = {
      id: `lead-card-${Date.now()}`,
      role: "assistant",
      content: "### Request Free Architecture Discovery & Consultation\nPlease share your contact details below. Our certified Microsoft Solutions Architects will formulate a customized deployment estimate and roadmap.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isLeadCard: true,
    };
    setMessages((prev) => [...prev, cardMsg]);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    if (text === "Schedule ERP Discovery Consultation") {
      setInputValue("");
      triggerConsultationCard();
      return;
    }

    const userMessage: WidgetMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [...messages, userMessage];
    setMessages(updated);
    setInputValue("");
    setIsLoading(true);

    const hasIntent = detectLeadIntent(text);

    try {
      const res = await fetch(`${apiBase}/api/customer-query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, source: "hybrid" }),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const data = await res.json();
      const replyText =
        data.reply ||
        "Thank you for contacting Coreenact. Our Microsoft Dynamics 365 architects are available at Info@coreenact.com.";

      const assistantMessage: WidgetMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => {
        const next = [...prev, assistantMessage];
        if (hasIntent) {
          next.push({
            id: `lead-card-${Date.now()}`,
            role: "assistant",
            content: "### Schedule a Direct Discovery Call\nOur certified Microsoft architects can review your current ERP setup and estimate migration timelines. Submit below to receive our official proposal package:",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isLeadCard: true,
          });
        }
        return next;
      });
    } catch (err: any) {
      console.warn("Chat agent error:", err);
      const assistantMessage: WidgetMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content:
          "Thank you for reaching out to Coreenact Technologies! We specialize in Microsoft Dynamics 365 Business Central deployments, cloud migrations, and India GST localization.\n\nConnect with our certified architects at **Info@coreenact.com** or call **+91 84487 96169**.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLeadSubmit = async (cardMsgId: string) => {
    if (!leadForm.name.trim() || !leadForm.email.trim()) {
      alert("Please provide your name and work email.");
      return;
    }

    setIsSubmittingLead(true);
    try {
      const result = await submitLead({
        name: leadForm.name,
        email: leadForm.email,
        phone: leadForm.phone,
        company: leadForm.company,
        interest: "Copilot Site Agent Consultation",
        notes: leadForm.notes,
        source: "Copilot Site Chat Agent",
        chatSnippet: messages.slice(-4).map((m) => `${m.role}: ${m.content.slice(0, 100)}`).join("\n"),
      });

      if (result.success) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === cardMsgId
              ? {
                  ...m,
                  leadSubmitted: true,
                  leadRefId: result.lead?.id || "CONFIRMED",
                }
              : m
          )
        );
      } else {
        alert(result.error || "Failed to submit request.");
      }
    } catch (e: any) {
      alert("Error submitting request: " + e.message);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-semibold shadow-lg backdrop-blur-md border border-white/10 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Chat with {agentName}</span>
          </div>

          <button
            onClick={handleOpenWidget}
            aria-label={`Open ${agentName}`}
            className="group relative flex items-center justify-center w-15 h-15 rounded-full bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer ring-4 ring-sky-400/25 p-2.5 overflow-hidden"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 blur-md opacity-60 group-hover:opacity-90 transition duration-300 -z-10" />

            <img
              src={logoUrl}
              alt={agentName}
              className="w-full h-full object-contain filter drop-shadow transition-transform duration-300 group-hover:scale-110"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/copilot-agent-logo.webp";
              }}
            />

            <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900" />
            </span>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-300 ${
            isExpanded
              ? "inset-2 sm:inset-6 md:inset-10"
              : "bottom-4 right-4 sm:bottom-6 sm:right-6 w-[95vw] sm:w-[460px] md:w-[490px] h-[640px] max-h-[92vh]"
          } flex flex-col bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden font-sans`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-1 flex items-center justify-center text-white shadow-md shrink-0 ring-1 ring-white/20">
                <img
                  src={logoUrl}
                  alt={agentName}
                  className="w-full h-full object-contain filter drop-shadow"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/copilot-agent-logo.webp";
                  }}
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base tracking-tight truncate">
                    {agentName}
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    Online
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="truncate">Microsoft Solutions Partner • D365 ERP</span>
                </div>
              </div>
            </div>

            {/* Header Actions (Reset, Expand, Close - NO LEADS SHOWN) */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={handleReset}
                title="Reset conversation"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                title={isExpanded ? "Collapse" : "Expand"}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer hidden sm:block"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={handleCloseWidget}
                title="Close chat"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-left scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
            {messages.map((msg) => {
              const isUser = msg.role === "user";

              // In-Chat Lead Capture Card
              if (msg.isLeadCard) {
                return (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-600 p-1 flex items-center justify-center shrink-0 shadow-xs">
                      <img src={logoUrl} alt="Agent" className="w-full h-full object-contain" />
                    </div>

                    <div className="w-full max-w-[90%] sm:max-w-[85%] rounded-2xl p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800/90 dark:to-blue-950/40 border border-blue-200 dark:border-blue-800 shadow-md">
                      <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-blue-200/60 dark:border-slate-700">
                        <span className="font-bold text-xs text-blue-800 dark:text-sky-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          Certified D365 Discovery Consultation
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">100% Free</span>
                      </div>

                      {msg.leadSubmitted ? (
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs">
                          <div className="flex items-center gap-2 font-bold mb-1">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span>Consultation Request Confirmed!</span>
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            Your inquiry has been routed to our Microsoft Solutions Team at <strong>Info@coreenact.com</strong>.
                            <br />
                            Reference ID: <span className="font-mono font-bold">{msg.leadRefId}</span>
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2 mt-2">
                          <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">
                            Enter your details to receive an executive sizing proposal and 1-on-1 strategy call with our certified enterprise architects.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Your Name *"
                              value={leadForm.name}
                              onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            />
                            <input
                              type="email"
                              placeholder="Work Email *"
                              value={leadForm.email}
                              onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="tel"
                              placeholder="Phone / WhatsApp"
                              value={leadForm.phone}
                              onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            />
                            <input
                              type="text"
                              placeholder="Company & Location"
                              value={leadForm.company}
                              onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                              className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            />
                          </div>
                          <button
                            onClick={() => handleLeadSubmit(msg.id)}
                            disabled={isSubmittingLead}
                            className="w-full mt-2 py-2 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md hover:from-blue-700 hover:to-indigo-700 transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {isSubmittingLead ? "Submitting..." : "Submit Discovery Request"}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs overflow-hidden ${
                      isUser ? "bg-blue-600 text-white" : "bg-slate-900 p-1"
                    }`}
                  >
                    {isUser ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <img src={logoUrl} alt="Agent" className="w-full h-full object-contain" />
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                      isUser
                        ? "bg-blue-600 text-white rounded-tr-xs"
                        : "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700 rounded-tl-xs"
                    }`}
                  >
                    {!isUser && (
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200 dark:border-slate-700 text-[10px] text-slate-500">
                        <span className="font-bold text-blue-600 dark:text-sky-300">{agentName}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                    )}

                    <div className={`prose prose-xs sm:prose-sm dark:prose-invert max-w-none break-words ${isUser ? "text-white" : ""}`}>
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                          ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                          ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                          li: ({ children }) => <li className="leading-snug">{children}</li>,
                          strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                          code: ({ children }) => (
                            <code className="px-1 py-0.5 rounded bg-slate-200 dark:bg-slate-900 font-mono text-[11px]">
                              {children}
                            </code>
                          ),
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>

                    {!isUser && (
                      <div className="mt-3 pt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 dark:border-slate-700/60 text-[11px]">
                        <button
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-500" />
                              <span className="text-emerald-600 font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={triggerConsultationCard}
                          className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-sky-400 hover:text-blue-700 dark:hover:text-sky-300 transition cursor-pointer"
                        >
                          <Calendar className="w-3 h-3" />
                          <span>Request Proposal</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-900 p-1 flex items-center justify-center shrink-0">
                  <img src={logoUrl} alt="Agent" className="w-full h-full object-contain animate-spin" />
                </div>
                <div className="rounded-2xl rounded-tl-xs p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                  <span>{agentName} is formulating verified response...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          {messages.length <= 4 && (
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_PROMPTS.map((promptText, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSendMessage(promptText)}
                    disabled={isLoading}
                    className="text-[11px] text-left px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 transition cursor-pointer truncate max-w-full"
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
            <div className="flex items-end gap-2 bg-slate-100 dark:bg-slate-800/90 rounded-2xl p-2 border border-slate-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 transition">
              <textarea
                ref={inputRef}
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Dynamics 365, migrations, GST, EdCore..."
                className="flex-1 bg-transparent resize-none border-0 focus:outline-none text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 max-h-28 py-1 px-1.5"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isLoading}
                className={`p-2.5 rounded-xl font-bold transition flex items-center justify-center shrink-0 cursor-pointer ${
                  inputValue.trim() && !isLoading
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:from-blue-700 hover:to-indigo-700"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 mt-2 px-1">
              <div className="flex items-center gap-1.5">
                <MicrosoftLogo className="w-3 h-3" />
                <span>Dynamics 365 • Info@coreenact.com</span>
              </div>
              <span className="font-mono">Shift+Enter for new line</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
