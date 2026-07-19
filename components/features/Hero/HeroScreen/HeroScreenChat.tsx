"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { heroConfig } from "../Hero.config";
import { Send, Edit2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HeroScreenChat({ onFinish }: { onFinish?: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const questions = heroConfig.chatForm;
  const isFinished = currentStep >= questions.length;

  useEffect(() => {
    // Scroll to bottom when step changes
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    if (!isFinished) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [currentStep, isFinished]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    setAnswers(prev => ({
      ...prev,
      [questions[currentStep].id]: inputValue.trim()
    }));
    
    setInputValue("");
    setCurrentStep(prev => prev + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEdit = (index: number) => {
    setCurrentStep(index);
    setInputValue(answers[questions[index].id] || "");
  };

  const handleSubmitEnquiry = () => {
    console.log("Submitting enquiry: ", answers);
    // Here we can trigger an API call later
    if (onFinish) onFinish();
    alert("Enquiry sent successfully!");
  };

  return (
    <div className="flex h-full w-full flex-col bg-zinc-950 text-white">
      {/* Minimized Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex shrink-0 items-center gap-3 border-b border-zinc-800 bg-zinc-900/50 p-4"
      >
        <div className="size-10 overflow-hidden rounded-full bg-zinc-800">
          <video 
            src="/placeholder-video.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="size-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-sm font-medium">{heroConfig.name}</h3>
          <p className="text-xs text-zinc-400">Online</p>
        </div>
      </motion.div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
        <div className="flex flex-col gap-4">
          <AnimatePresence initial={false}>
            {questions.slice(0, currentStep + 1).map((q, index) => {
              const isCurrent = index === currentStep;
              const answer = answers[q.id];

              return (
                <div key={q.id} className="flex flex-col gap-3">
                  {/* Bot Question */}
                  <motion.div
                    initial={{ opacity: 0, x: -20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-800 px-4 py-2.5 text-sm"
                  >
                    {q.question}
                  </motion.div>

                  {/* User Answer (if answered and not currently editing this step) */}
                  {!isCurrent && answer !== undefined && (
                    <motion.div
                      initial={{ opacity: 0, x: 20, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className="group relative ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2.5 text-sm"
                    >
                      {answer}
                      <button 
                        onClick={() => handleEdit(index)}
                        className="absolute -left-8 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-800 text-zinc-400 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
                        title="Edit answer"
                      >
                        <Edit2 size={12} />
                      </button>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </AnimatePresence>
          <div ref={messagesEndRef} className="h-2" />
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0 border-t border-zinc-800 bg-zinc-950 p-4">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="relative flex items-center"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={questions[currentStep]?.placeholder || "Type your answer..."}
                className="w-full rounded-full border border-zinc-700 bg-zinc-900 py-3 pl-4 pr-12 text-sm text-white placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="absolute right-1.5 top-1.5 flex size-9 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600"
              >
                <Send size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="submit"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center"
            >
              <button
                onClick={handleSubmitEnquiry}
                className="w-full rounded-full bg-blue-600 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Send Enquiry
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
