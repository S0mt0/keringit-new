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
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Project } from "@/hooks/use-chat"

interface AppSidebarProps {
  projects: Project[]
  currentProject: Project | null
  onCreateProject: (name: string, type: Project["type"]) => void
  onSwitchProject: (projectId: string) => void
  hasActiveChat: boolean
}

const projectTypeIcons = {
  web: Globe,
  mobile: Smartphone,
  "smart-contract": Code,
  api: Zap,
  ai: MessageSquare,
}

export function AppSidebar({
  projects,
  currentProject,
  onCreateProject,
  onSwitchProject,
  hasActiveChat,
}: AppSidebarProps) {
  return (
    <Sidebar className="border-gray-800">
      <SidebarHeader className="p-6 border-b border-gray-800">
        {hasActiveChat ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">keringit</h1>
                <Badge variant="secondary" className="text-xs bg-green-500/20 text-green-300 border-green-500/30">
                  AI v2.0
                </Badge>
              </div>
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

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search projects..."
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 h-9"
              />
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-bold text-xl">K</span>
            </div>
            <h1 className="font-bold text-xl text-white mb-1">keringit</h1>
            <Badge variant="secondary" className="text-xs bg-green-500/20 text-green-300 border-green-500/30">
              AI v2.0
            </Badge>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="px-4">
        {hasActiveChat && (
          <>
            <SidebarGroup>
              <SidebarGroupLabel className="text-gray-400 text-xs uppercase tracking-wider font-medium px-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="text-gray-300 hover:text-white hover:bg-gray-800">
                      <Search className="w-4 h-4" />
                      <span>Search</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="text-gray-300 hover:text-white hover:bg-gray-800">
                      <Folder className="w-4 h-4" />
                      <span>Projects</span>
                      <Badge variant="secondary" className="ml-auto text-xs bg-gray-700 text-gray-300">
                        {projects.length}
                      </Badge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="text-gray-300 hover:text-white hover:bg-gray-800">
                      <History className="w-4 h-4" />
                      <span>Recent</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-gray-400 text-xs uppercase tracking-wider font-medium px-2">
                Recent Projects
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <AnimatePresence>
                    {projects.slice(0, 8).map((project, index) => {
                      const IconComponent = projectTypeIcons[project.type]
                      const isActive = currentProject?.id === project.id

                      return (
                        <motion.div
                          key={project.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <SidebarMenuItem>
                            <SidebarMenuButton
                              className={`group relative h-auto py-3 ${
                                isActive
                                  ? "bg-green-600/20 text-white border-l-2 border-green-500"
                                  : "text-gray-300 hover:text-white hover:bg-gray-800"
                              }`}
                              onClick={() => onSwitchProject(project.id)}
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
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
    </Sidebar>
  )
}
