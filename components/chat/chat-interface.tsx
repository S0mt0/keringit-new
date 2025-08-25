"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Send,
  Paperclip,
  Mic,
  ImageIcon,
  Plus,
  Smile,
  Code,
  Zap,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageBubble } from "./message-bubble";
import { TypingIndicator } from "./typing-indicator";
import { Badge } from "@/components/ui/badge";
import type { Message } from "@/lib/hooks";

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (content: string, files?: File[]) => void;
}

const quickPrompts = [
  {
    icon: Code,
    text: "Build a React component",
    color:
      "bg-gray-800/30 text-gray-300 hover:bg-green-500/20 hover:text-green-300",
  },
  {
    icon: Zap,
    text: "Create an API endpoint",
    color:
      "bg-gray-800/30 text-gray-300 hover:bg-green-500/20 hover:text-green-300",
  },
  {
    icon: Sparkles,
    text: "Generate smart contract",
    color:
      "bg-gray-800/30 text-gray-300 hover:bg-green-500/20 hover:text-green-300",
  },
];

export function ChatInterface({
  messages,
  isLoading,
  onSendMessage,
}: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [showQuickPrompts, setShowQuickPrompts] = useState(
    messages.length === 0
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    setShowQuickPrompts(messages.length === 0);
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput("");
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);

    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    onSendMessage(prompt);
    setShowQuickPrompts(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onSendMessage(
        `Uploaded ${files.length} file(s): ${files
          .map((f) => f.name)
          .join(", ")}`,
        files
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-900 bg-black">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-white">Chat</h2>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <Badge
            variant="secondary"
            className="bg-green-500/20 text-green-300 border-green-500/30"
          >
            GPT-4 Turbo
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            className="text-gray-400 hover:text-white h-8 w-8 p-0"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {/* Quick Prompts */}
        {showQuickPrompts && (
          <div className="p-4 border-b border-gray-900">
            <h3 className="text-sm font-medium text-gray-300 mb-3">
              Quick Start
            </h3>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className={`${prompt.color} border border-current/20 hover:bg-current/30`}
                  onClick={() => handleQuickPrompt(prompt.text)}
                >
                  <prompt.icon className="w-4 h-4 mr-2" />
                  {prompt.text}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="p-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {messages.map((message, index) => (
              <MessageBubble key={message.id} message={message} index={index} />
            ))}
          </AnimatePresence>

          {isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area - Sticky at bottom */}
      <div className="sticky bottom-0 bg-black border-t border-gray-900 p-4">
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              placeholder="Ask Keringit to build something amazing..."
              className="min-h-[60px] max-h-[200px] bg-gray-950/50 border-gray-800/50 text-white placeholder:text-gray-500 pr-32 resize-none rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent auto-resize-textarea"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />

            {/* Input Actions */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />

              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-gray-800"
                onClick={() => fileInputRef.current?.click()}
              >
                <Paperclip className="w-4 h-4" />
              </Button>

              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-gray-800"
              >
                <ImageIcon className="w-4 h-4" />
              </Button>

              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-gray-800"
              >
                <Smile className="w-4 h-4" />
              </Button>

              <Button
                type="button"
                size="sm"
                variant="ghost"
                className={`h-8 w-8 p-0 ${
                  isRecording
                    ? "text-red-400 bg-red-500/20"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
                onClick={() => setIsRecording(!isRecording)}
              >
                <Mic className="w-4 h-4" />
              </Button>

              <Button
                type="submit"
                size="sm"
                className="h-8 w-8 p-0 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 ml-1"
                disabled={!input.trim() || isLoading}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </form>

        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span>
              Keringit can make mistakes. Please verify important information.
            </span>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-900 rounded text-xs">⌘</kbd>
              <kbd className="px-2 py-1 bg-gray-900 rounded text-xs">Enter</kbd>
              <span>to send</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>v2.0-beta</span>
            <div className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>GPT-4</span>
          </div>
        </div>
      </div>
    </div>
  );
}
