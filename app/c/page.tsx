"use client";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ChatInterface } from "@/components/chat/chat-interface";
import { OutputPanel } from "@/components/output/output-panel";
// import { GlobalTopBar } from "@/components/layout/global-top-bar";
import { HoverSidebar } from "@/components/sidebar/hover-sidebar";
import { MobileSidebar } from "@/components/sidebar/mobile-sidebar";
import { MobileTabBar } from "@/components/mobile/mobile-tab-bar";
import { Menu, Monitor, Smartphone } from "lucide-react";
import { Toaster } from "sonner";

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { useChat, useIsMobile } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function Page() {
  const {
    messages,
    isLoading,
    hasActiveChat,
    sendMessage,
    currentProject,
    projects,
    createProject,
    switchProject,
  } = useChat();

  const isMobile = useIsMobile();
  const [showMobileWarning, setShowMobileWarning] = useState(false);
  const [desktopSidebarVisible, setDesktopSidebarVisible] = useState(false);
  const [mobileSidebarVisible, setMobileSidebarVisible] = useState(false);
  const [isHoveringLeft, setIsHoveringLeft] = useState(false);
  const [mobileActiveTab, setMobileActiveTab] = useState<"chat" | "preview">(
    "chat"
  );

  // Desktop hover logic - only for desktop
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientX <= 20) {
        setIsHoveringLeft(true);
        setDesktopSidebarVisible(true);
      } else if (e.clientX > 320) {
        setIsHoveringLeft(false);
        setTimeout(() => {
          if (!isHoveringLeft) {
            setDesktopSidebarVisible(false);
          }
        }, 300);
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [isHoveringLeft, isMobile]);

  // Show mobile warning for active chat
  if (isMobile && hasActiveChat && !showMobileWarning) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto">
            <Smartphone className="w-8 h-8 text-white" />
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              Mobile Experience Limited
            </h2>
            <p className="text-gray-400 leading-relaxed">
              The full development interface works best on desktop or tablet
              devices. For the optimal experience, please switch to a larger
              screen.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => setShowMobileWarning(true)}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
            >
              Continue Anyway
            </Button>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Monitor className="w-4 h-4" />
              <span>Recommended for desktop</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Mobile Chat Header - Only during active chat */}
      {isMobile && hasActiveChat && (
        <div className="flex items-center gap-3 p-4 border-b border-gray-800 bg-black">
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-gray-800 h-8 w-8 p-0"
            onClick={() => setMobileSidebarVisible(!mobileSidebarVisible)}
          >
            <Menu className="w-4 h-4" />
          </Button>
          <Logo />
          <div className="flex-1" />
          <span className="text-sm text-gray-400">
            {currentProject?.name || "New Project"}
          </span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 relative overflow-hidden">
        {/* Desktop Hover Sidebar - Hidden on mobile */}
        {!isMobile && (
          <HoverSidebar
            visible={desktopSidebarVisible}
            projects={projects}
            currentProject={currentProject}
            onCreateProject={createProject}
            onSwitchProject={switchProject}
            hasActiveChat={hasActiveChat}
            onMouseEnter={() => setIsHoveringLeft(true)}
            onMouseLeave={() => setIsHoveringLeft(false)}
            onClose={() => setDesktopSidebarVisible(false)}
          />
        )}

        {/* Mobile Sidebar - Hidden on desktop */}
        {isMobile && (
          <MobileSidebar
            visible={mobileSidebarVisible}
            projects={projects}
            currentProject={currentProject}
            onCreateProject={createProject}
            onSwitchProject={switchProject}
            hasActiveChat={hasActiveChat}
            onClose={() => setMobileSidebarVisible(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          <AnimatePresence mode="wait">
            {isMobile ? (
              // Mobile: Single panel with tab switching
              <div className="h-full w-full relative">
                {mobileActiveTab === "chat" ? (
                  <ChatInterface
                    messages={messages}
                    isLoading={isLoading}
                    onSendMessage={sendMessage}
                  />
                ) : (
                  <OutputPanel
                    messages={messages}
                    currentProject={currentProject}
                    isLoading={isLoading}
                  />
                )}

                {/* Mobile Tab Bar */}
                <MobileTabBar
                  activeTab={mobileActiveTab}
                  onTabChange={setMobileActiveTab}
                  hasMessages={messages.length > 0}
                />
              </div>
            ) : (
              // Desktop: Resizable panels
              <ResizablePanelGroup direction="horizontal" className="h-full">
                <ResizablePanel defaultSize={35} minSize={25} maxSize={60}>
                  <div className="h-full border-r border-gray-800">
                    <ChatInterface
                      messages={messages}
                      isLoading={isLoading}
                      onSendMessage={sendMessage}
                    />
                  </div>
                </ResizablePanel>
                <ResizableHandle className="w-1 bg-gray-800 hover:bg-green-500 transition-colors" />
                <ResizablePanel defaultSize={65} minSize={40} maxSize={75}>
                  <OutputPanel
                    messages={messages}
                    currentProject={currentProject}
                    isLoading={isLoading}
                  />
                </ResizablePanel>
              </ResizablePanelGroup>
            )}
          </AnimatePresence>
        </div>

        {/* Left edge hover zone - Desktop only */}
        {!isMobile && (
          <div className="absolute left-0 top-0 w-5 h-full z-10 pointer-events-auto" />
        )}
      </div>

      <Toaster theme="dark" />
    </div>
  );
}
