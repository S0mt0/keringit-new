"use client"

import { motion } from "framer-motion"
import { Brain } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex gap-4 justify-start"
    >
      <Avatar className="w-10 h-10 border-2 border-purple-500/30">
        <AvatarFallback className="bg-gradient-to-br from-purple-600 to-blue-600">
          <Brain className="w-5 h-5" />
        </AvatarFallback>
      </Avatar>

      <Card className="bg-gray-800/30 backdrop-blur-sm border-gray-700/50 p-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
          <span className="text-sm text-gray-400 ml-2">AI is thinking...</span>
        </div>
      </Card>
    </motion.div>
  )
}
