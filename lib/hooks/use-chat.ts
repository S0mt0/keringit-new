"use client"

import { useState, useCallback } from "react"
import { toast } from "sonner"

export interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: Date
  type?: "text" | "code" | "thinking" | "error"
  metadata?: {
    language?: string
    filename?: string
    tokens?: number
    model?: string
  }
}

export interface Project {
  id: string
  name: string
  description: string
  type: "web" | "mobile" | "smart-contract" | "api" | "ai"
  status: "active" | "completed" | "paused"
  lastModified: Date
  messageCount: number
  files: Array<{
    name: string
    type: string
    size: number
    content?: string
  }>
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasActiveChat, setHasActiveChat] = useState(false)
  const [currentProject, setCurrentProject] = useState<Project | null>(null)
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Moolah DEX",
      description: "Decentralized exchange smart contract",
      type: "smart-contract",
      status: "active",
      lastModified: new Date(Date.now() - 2 * 60 * 60 * 1000),
      messageCount: 15,
      files: [
        { name: "contract.sol", type: "solidity", size: 2048 },
        { name: "policy.json", type: "json", size: 1024 },
      ],
    },
    {
      id: "2",
      name: "React Dashboard",
      description: "Modern admin dashboard with charts",
      type: "web",
      status: "completed",
      lastModified: new Date(Date.now() - 24 * 60 * 60 * 1000),
      messageCount: 8,
      files: [
        { name: "dashboard.tsx", type: "typescript", size: 3072 },
        { name: "styles.css", type: "css", size: 512 },
      ],
    },
  ])

  const sendMessage = useCallback(
    async (content: string, files?: File[]) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
        timestamp: new Date(),
        type: "text",
      }

      setMessages((prev) => [...prev, userMessage])
      setHasActiveChat(true)
      setIsLoading(true)

      // Create project if first message
      if (!currentProject) {
        const newProject: Project = {
          id: Date.now().toString(),
          name: content.slice(0, 30) + "...",
          description: "AI-generated project",
          type: "web",
          status: "active",
          lastModified: new Date(),
          messageCount: 1,
          files: [],
        }
        setCurrentProject(newProject)
        setProjects((prev) => [newProject, ...prev])
      }

      // Simulate AI thinking
      const thinkingMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Analyzing your request and generating solution...",
        timestamp: new Date(),
        type: "thinking",
      }
      setMessages((prev) => [...prev, thinkingMessage])

      // Simulate streaming response
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.type !== "thinking"))

        const responses = [
          "I'll help you build that! Let me break this down into components and create a comprehensive solution.",
          "Based on your requirements, I'm generating the optimal architecture and implementation strategy.",
          "Here's what I'm creating for you with modern best practices and advanced features.",
        ]

        const aiMessage: Message = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          type: "text",
          metadata: {
            tokens: 150,
            model: "keringit-v2",
          },
        }

        setMessages((prev) => [...prev, aiMessage])
        setIsLoading(false)
        toast.success("Response generated successfully!")
      }, 2000)
    },
    [currentProject],
  )

  const createProject = useCallback((name: string, type: Project["type"]) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      description: `New ${type} project`,
      type,
      status: "active",
      lastModified: new Date(),
      messageCount: 0,
      files: [],
    }
    setProjects((prev) => [newProject, ...prev])
    setCurrentProject(newProject)
    setMessages([])
    setHasActiveChat(false)
    toast.success(`Created new ${type} project: ${name}`)
  }, [])

  const switchProject = useCallback(
    (projectId: string) => {
      const project = projects.find((p) => p.id === projectId)
      if (project) {
        setCurrentProject(project)
        setMessages([]) // In real app, load project messages
        setHasActiveChat(project.messageCount > 0)
        toast.success(`Switched to ${project.name}`)
      }
    },
    [projects],
  )

  return {
    messages,
    isLoading,
    hasActiveChat,
    sendMessage,
    currentProject,
    projects,
    createProject,
    switchProject,
  }
}
