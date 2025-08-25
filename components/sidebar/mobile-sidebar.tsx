"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquare,
  Search,
  Plus,
  History,
  Folder,
  Code,
  Smartphone,
  Globe,
  Zap,
  ChevronDown,
  MoreHorizontal,
  Clock,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Project } from "@/hooks/use-chat"

interface MobileSidebarProps {
  visible: boolean
  projects: Project[]
  currentProject: Project | null
  onCreateProject: (name: string, type: Project["type"]) => void
  onSwitchProject: (projectId: string) => void
  hasActiveChat: boolean
  onClose: () => void
}

const projectTypeIcons = {
  web: Globe,
  mobile: Smartphone,
  "smart-contract": Code,
  api: Zap,
  ai: MessageSquare,
}

export function MobileSidebar({
  visible,
  projects,
  currentProject,
  onCreateProject,
  onSwitchProject,
  hasActiveChat,
  onClose,
}: MobileSidebarProps) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-80 bg-black border-r border-gray-800 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Projects</h2>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-gray-400 hover:text-white h-8 w-8 p-0"
                  onClick={onClose}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full justify-between bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white h-10">
                    <div className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      <span>New Project</span>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 bg-gray-900 border-gray-700">
                  <DropdownMenuItem onClick={() => onCreateProject("Web App", "web")}>
                    <Globe className="w-4 h-4 mr-2" />
                    Web Application
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onCreateProject("Mobile App", "mobile")}>
                    <Smartphone className="w-4 h-4 mr-2" />
                    Mobile App
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onCreateProject("Smart Contract", "smart-contract")}>
                    <Code className="w-4 h-4 mr-2" />
                    Smart Contract
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onCreateProject("API Service", "api")}>
                    <Zap className="w-4 h-4 mr-2" />
                    API Service
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search projects..."
                  className="pl-10 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 h-9"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {/* Navigation - Always show */}
              <div className="mb-6">
                <h3 className="text-gray-400 text-xs uppercase tracking-wider font-medium px-2 mb-3">Navigation</h3>
                <div className="space-y-1">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800 h-9"
                  >
                    <Folder className="w-4 h-4 mr-3" />
                    <span>Projects</span>
                    <Badge variant="secondary" className="ml-auto text-xs bg-gray-700 text-gray-300">
                      {projects.length}
                    </Badge>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800 h-9"
                  >
                    <History className="w-4 h-4 mr-3" />
                    <span>Recent</span>
                  </Button>
                </div>
              </div>

              {/* Recent Projects - Always show if there are projects */}
              {projects.length > 0 && (
                <div>
                  <h3 className="text-gray-400 text-xs uppercase tracking-wider font-medium px-2 mb-3">
                    Recent Projects
                  </h3>
                  <div className="space-y-2">
                    {projects.slice(0, 8).map((project, index) => {
                      const IconComponent = projectTypeIcons[project.type]
                      const isActive = currentProject?.id === project.id

                      return (
                        <motion.div
                          key={project.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Button
                            variant="ghost"
                            className={`group relative w-full h-auto py-3 px-3 ${
                              isActive
                                ? "bg-green-600/20 text-white border-l-2 border-green-500"
                                : "text-gray-300 hover:text-white hover:bg-gray-800"
                            }`}
                            onClick={() => {
                              onSwitchProject(project.id)
                              onClose()
                            }}
                          >
                            <div className="flex items-start gap-3 w-full">
                              <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                <IconComponent className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0 text-left">
                                <div className="font-medium truncate text-sm">{project.name}</div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-xs text-gray-500 capitalize">{project.type}</span>
                                  <span className="text-xs text-gray-600">•</span>
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-gray-500" />
                                    <span className="text-xs text-gray-500">
                                      {project.lastModified.toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <div
                                    className={`w-2 h-2 rounded-full ${
                                      project.status === "active"
                                        ? "bg-green-500"
                                        : project.status === "completed"
                                          ? "bg-blue-500"
                                          : "bg-yellow-500"
                                    }`}
                                  />
                                  <span className="text-xs text-gray-500">{project.messageCount} messages</span>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                              >
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </div>
                          </Button>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
