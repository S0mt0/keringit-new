"use client"

import { motion } from "framer-motion"
import { MessageSquare, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MobileTabBarProps {
  activeTab: "chat" | "preview"
  onTabChange: (tab: "chat" | "preview") => void
  hasMessages: boolean
}

export function MobileTabBar({ activeTab, onTabChange, hasMessages }: MobileTabBarProps) {
  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center bg-gray-900/90 backdrop-blur-lg border border-gray-700 rounded-full p-1 shadow-lg"
      >
        <Button
          size="sm"
          variant={activeTab === "chat" ? "default" : "ghost"}
          className={`h-10 px-4 rounded-full transition-all ${
            activeTab === "chat"
              ? "bg-green-600 text-white shadow-md"
              : "text-gray-400 hover:text-white hover:bg-gray-800"
          }`}
          onClick={() => onTabChange("chat")}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Chat
        </Button>

        <Button
          size="sm"
          variant={activeTab === "preview" ? "default" : "ghost"}
          className={`h-10 px-4 rounded-full transition-all ${
            activeTab === "preview"
              ? "bg-green-600 text-white shadow-md"
              : "text-gray-400 hover:text-white hover:bg-gray-800"
          }`}
          onClick={() => onTabChange("preview")}
          disabled={!hasMessages}
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </motion.div>
    </div>
  )
}
