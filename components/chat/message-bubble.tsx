"use client";

import { motion } from "framer-motion";
import { Copy, ThumbsUp, ThumbsDown, User, Bot, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CodeBlock } from "./code-block";
import type { Message } from "@/lib/hooks";

interface MessageBubbleProps {
  message: Message;
  index: number;
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isThinking = message.type === "thinking";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <Avatar className="w-10 h-10 border-2 border-green-500/30">
          <AvatarFallback className="bg-gradient-to-br from-green-600 to-emerald-600">
            {isThinking ? (
              <Brain className="w-5 h-5" />
            ) : (
              <Bot className="w-5 h-5" />
            )}
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`max-w-[80%] ${isUser ? "order-first" : ""}`}>
        <div
          className={`p-4 rounded-xl ${
            isUser ? "text-white" : isThinking ? "animate-pulse" : ""
          }`}
        >
          {!isUser && message.metadata && (
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700/30">
              <Badge
                variant="secondary"
                className="text-xs bg-green-500/20 text-green-300 border-green-500/30"
              >
                {message.metadata.model || "keringit-v2"}
              </Badge>
              {message.metadata.tokens && (
                <Badge
                  variant="secondary"
                  className="text-xs bg-gray-500/20 text-gray-300 border-gray-500/30"
                >
                  {message.metadata.tokens} tokens
                </Badge>
              )}
            </div>
          )}

          {message.type === "code" ? (
            <CodeBlock
              code={message.content}
              language={message.metadata?.language || "javascript"}
              filename={message.metadata?.filename}
            />
          ) : (
            <div className="prose prose-invert max-w-none">
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-white">
                {message.content}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-700/30">
            <span className="text-xs opacity-70 text-gray-400">
              {message.timestamp.toLocaleTimeString()}
            </span>

            {!isUser && !isThinking && (
              <div className="flex items-center gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 hover:bg-gray-700/50 text-gray-400 hover:text-white"
                >
                  <Copy className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 hover:bg-gray-700/50 text-gray-400 hover:text-white"
                >
                  <ThumbsUp className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 hover:bg-gray-700/50 text-gray-400 hover:text-white"
                >
                  <ThumbsDown className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isUser && (
        <Avatar className="w-10 h-10 border-2 border-gray-600">
          <AvatarFallback className="bg-gray-700">
            <User className="w-5 h-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </motion.div>
  );
}
