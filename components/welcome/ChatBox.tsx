"use client";
import React, { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion, spring } from "framer-motion";
import { ArrowRight, Lock, Globe } from "lucide-react";
import Typewriter from "typewriter-effect";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useWelcomeScreenInput } from "@/lib/hooks";

export const ChatBox = () => {
  const [selectedChain, setSelectedChain] = useState("evm");
  const [privacyMode, setPrivacyMode] = useState<"public" | "private">(
    "public"
  );

  const {
    handleInputChange,
    handleKeyDown,
    handleSubmit,
    isFocused,
    input,
    textareaRef,
  } = useWelcomeScreenInput();

  const prompts = [
    "Create me a clone of uniswap DEX with 2% swap fees",
    "Build an NFT collection with 10% royalties",
    "Create a staking wallet that holds my ETH and gives me APR",
    "Create a guess card game that accepts 1 $GIT to play and gives me a random number",
    "Create a SOL token named meme with sells tax of 10% which is added raydium",
  ];

  const chainOptions = {
    evm: {
      label: "EVM",
      description: "Deploy on supported EVM chains",
    },
    svm: {
      label: "SVM",
      description: "Deploy on Solana",
    },
  };

  const containerVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: spring,
        damping: 20,
        stiffness: 100,
        duration: 0.8,
      },
    },
  };

  return (
    <motion.section
      className="relative z-10 my-14 md:my-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="w-full max-w-5xl mx-auto relative">
        <div className="relative backdrop-blur-sm rounded-lg p-[2px] shadow-2xl">
          <div className="bg-[#0d0b0b] rounded-lg overflow-hidden border border-gray-800/30">
            {/* Window controls and balance */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#0d0b0b]/95 border-b border-gray-800/30 backdrop-blur-sm">
              <div className="flex gap-1.5 items-center justify-center">
                <span className="w-3 h-3 min-[480px]:w-3.5 min-[480px]:h-3.5 rounded-full border border-red-400" />
                <span className="w-3 h-3 min-[480px]:w-3.5 min-[480px]:h-3.5 rounded-full border border-yellow-400" />
                <span className="w-3 h-3 min-[480px]:w-3.5 min-[480px]:h-3.5 rounded-full border border-green-500" />
              </div>
              <div className="flex items-center gap-3 text-gray-200 text-sm font-mono bg-black/20 px-3 py-1 rounded-full">
                <span>[ 1 $GIT</span>
                <span className="text-orange-200">⇌</span>
                <span>$0.00 ]</span>
              </div>
            </div>

            {/* Chat area */}
            <div className="p-4 min-h-[300px] bg-gradient-to-b from-transparent to-black/20">
              <div className="flex items-start gap-3">
                <img
                  src="/kerin.png"
                  alt="AI Assistant"
                  className="object-cover w-8 h-8 rounded-full shrink-0 ring-2 ring-[#5b4fff]/30"
                />

                <div className="px-4 py-2 bg-[#fbdfd2]/10 rounded-[0_2rem_2rem_2rem] text-gray-200 shadow-lg backdrop-blur-sm font-mono text-sm">
                  <TypeAnimation
                    sequence={[
                      "Hi, I'm Kerin! What can I help you ship today?",
                    ]}
                    wrapper="span"
                    speed={50}
                    cursor={false}
                    repeat={0}
                    className="font-normal text-base text-start"
                    style={{
                      whiteSpace: "pre-line",
                      // fontSize: "1rem",
                      textAlign: "start",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Input area */}
            <div className="p-3 bg-black/40 backdrop-blur-sm">
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <div className="flex-1 text-zinc-500 relative w-full">
                    {input.trim() === "" && !isFocused && (
                      <div className="pointer-events-none absolute top-2.5 left-4 inset-0 h-fit w-fit text-start">
                        <Typewriter
                          options={{
                            strings: prompts,
                            autoStart: true,
                            loop: true,
                            delay: 15,
                            deleteSpeed: 5,
                          }}
                        />
                      </div>
                    )}
                    <textarea
                      value={input}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      ref={textareaRef}
                      className="w-full bg-[#1A1A1A] text-gray-200 text-base rounded-xl px-4 py-2.5 pr-28 border border-gray-800/30 focus:outline-none focus:ring-2 focus:ring-[#5b4fff]/50 focus:border-transparent placeholder-gray-500 font-mono shadow-inner resize-none"
                      rows={3}
                    />
                    <motion.button
                      className="absolute right-2 bottom-2 px-3 py-1.5 bg-white/90 text-black disabled:bg-[#3b3b3f] disabled:text-white rounded-lg font-medium cursor-pointer disabled:cursor-not-allowed transition-all hover:shadow-lg hover:-translate-y-[2px] flex items-center gap-2 mb-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={!input?.trim().length}
                      onClick={handleSubmit}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Select
                      value={privacyMode}
                      onValueChange={(value: "public" | "private") =>
                        setPrivacyMode(value)
                      }
                    >
                      <SelectTrigger className="w-[140px] bg-[#252525] border-none text-gray-200 hover:bg-gray-700/30 transition-colors">
                        <div className="flex items-center gap-2">
                          {privacyMode === "private" ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <Globe className="w-4 h-4" />
                          )}
                          <span className="capitalize">
                            {privacyMode}
                            {privacyMode === "private"}
                          </span>
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#1A1A1A] border-gray-800 w-[200px]">
                        <SelectGroup>
                          <SelectItem
                            value="public"
                            className="text-gray-200 focus:bg-gray-400/30 focus:text-gray-200 mb-2  "
                          >
                            <div className="flex flex-col gap-1 ">
                              <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4" />
                                <span className="font-medium">Public</span>
                              </div>
                              <span className="text-xs text-gray-400">
                                Anyone can remix
                              </span>
                            </div>
                          </SelectItem>
                          <SelectItem
                            value="private"
                            className="text-gray-200 focus:bg-gray-400/30 focus:text-gray-200"
                          >
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <Lock className="w-4 h-4" />
                                <span className="font-medium">Private</span>
                                <span className="text-xs text-blue-400 px-1.5 py-0.5 rounded bg-blue-400/10 font-semibold">
                                  Pro
                                </span>
                              </div>
                              <span className="text-xs text-gray-400">
                                Build in private
                              </span>
                            </div>
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <Select
                    value={selectedChain}
                    onValueChange={setSelectedChain}
                  >
                    <SelectTrigger className="w-[140px] bg-[#252525] border-none text-gray-200 hover:bg-gray-700/30 transition-colors">
                      <SelectValue>
                        {selectedChain
                          ? chainOptions[
                              selectedChain as keyof typeof chainOptions
                            ].label
                          : "Select chain"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-gray-800">
                      <SelectGroup>
                        <SelectLabel className="text-gray-400">
                          Available Networks
                        </SelectLabel>
                        <SelectItem
                          value="evm"
                          className="text-gray-200 focus:bg-gray-700/30 focus:text-gray-200"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">
                              {chainOptions.evm.label}
                            </span>
                            <span className="text-xs text-gray-400">
                              {chainOptions.evm.description}
                            </span>
                          </div>
                        </SelectItem>
                        <SelectItem
                          value="svm"
                          className="text-gray-200 focus:bg-gray-700/30 focus:text-gray-200"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">
                              {chainOptions.svm.label}
                            </span>
                            <span className="text-xs text-gray-400">
                              {chainOptions.svm.description}
                            </span>
                          </div>
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
