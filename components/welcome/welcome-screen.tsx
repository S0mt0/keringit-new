"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Code,
  Zap,
  Brain,
  Check,
  Star,
  ArrowRight,
  Play,
  Users,
  Shield,
  Zap as ZapIcon,
  Globe,
  BarChart3,
} from "lucide-react";
import { FaGithub, FaXTwitter, FaDiscord } from "react-icons/fa6";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "../logo";
import ParallaxBackground from "../layout/ParallaxBackground";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Sticker } from "./keringit-sticker";
import { NavBar } from "./navbar";
import { ChatBox } from "./ChatBox";

interface WelcomeScreenProps {
  onSendMessage: (content: string, files?: File[]) => void;
}

const suggestedPrompts = [
  {
    title: "Build a DeFi Protocol",
    description: "Create smart contracts for lending and borrowing",
    icon: Code,
    category: "Smart Contract",
  },
  {
    title: "AI-Powered Dashboard",
    description: "React dashboard with real-time analytics",
    icon: Brain,
    category: "Web App",
  },
  {
    title: "Mobile Trading App",
    description: "Cross-platform crypto trading interface",
    icon: Zap,
    category: "Mobile",
  },
  {
    title: "NFT Marketplace",
    description: "Full-stack marketplace with Web3 integration",
    icon: Sparkles,
    category: "Full Stack",
  },
];

const features = [
  "Real-time code generation",
  "Smart contract deployment",
  "Multi-framework support",
  "AI-powered debugging",
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for individual developers",
    features: [
      "5 AI agents per month",
      "Basic templates",
      "Community support",
      "Standard response time",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For professional developers and teams",
    features: [
      "Unlimited AI agents",
      "Premium templates",
      "Priority support",
      "Advanced analytics",
      "Custom integrations",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: [
      "Everything in Pro",
      "Dedicated support",
      "Custom AI training",
      "SLA guarantees",
      "On-premise deployment",
    ],
    popular: false,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Senior Developer",
    company: "TechCorp",
    content:
      "Keringit transformed how we build AI agents. The speed and quality are incredible.",
    avatar: "SC",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "CTO",
    company: "StartupXYZ",
    content:
      "We went from concept to production in days, not months. Game changer.",
    avatar: "MR",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Product Manager",
    company: "InnovateLab",
    content:
      "The AI agents we built are more intelligent than anything we could code manually.",
    avatar: "EW",
    rating: 5,
  },
];

export function WelcomeScreen() {
  return (
    <div className="w-full p-0 m-0 bg-black">
      <ParallaxBackground />
      {/* Hero Section */}
      <NavBar />
      <div className="px-2 sm:px-6">
        <section className="bg-[url('/neon-bg.jpg')] relative w-full bg-center bg-cover rounded-4xl min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center mt-50"
          >
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent mb-4 sm:mb-6"
            >
              Talk it. Ship it. Own it.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto mb-6 sm:mb-8 px-4"
            >
              Transform natural language into production-ready AI agents.{" "}
              <span className="text-white font-semibold">
                No code required.
              </span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-2 sm:gap-3 text-sm text-gray-500 px-4 mb-8"
            >
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-slate-200"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  {feature}
                </div>
              ))}
            </motion.div>
            {/* Input Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="w-full max-w-4xl mx-auto px-4"
            >
              <ChatBox />
            </motion.div>
          </motion.div>
        </section>
      </div>
      {/* MacBook Demo Section */}
      <section className="pt-40 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              See it in action
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Watch how Keringit transforms your ideas into intelligent AI
              agents with our interactive demo
            </p>
          </motion.div>
          <MacbookScroll
            title={
              <span>
                AI Agents that actually work. <br /> See the magic happen.
              </span>
            }
            badge={<Sticker className="h-10 w-10 -rotate-12 transform" />}
            src="/snippet.png"
            // src="/video-demo.mp4"
            showGradient={false}
          />
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black/20 to-black/40">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Heading and description */}
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                  At your command.
                </h2>
                <p className="text-lg text-gray-400 max-w-lg mb-8">
                  Navigate Keringit with natural language. Quickly search,
                  build, or manage your AI agents without lifting your hands
                  from your keyboard.
                </p>
              </div>
              {/* Right: Command K image */}
              <div className="flex justify-center lg:justify-end">
                <img
                  src="/command-k.jpg"
                  alt="Command K"
                  className="w-[320px] h-auto rounded-xl shadow-lg border border-gray-800"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
            {/* Second row: Weekly insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-20">
              {/* Left: Example card (newsletter) */}
              <div className="flex justify-center lg:justify-start">
                <div className="bg-gray-900/80 rounded-2xl shadow-lg p-6 flex items-center gap-6 min-w-[340px] max-w-[400px] border border-gray-800">
                  <div className="bg-gray-800 rounded-lg p-3 flex items-center justify-center">
                    {/* Envelope icon or image can go here, or use emoji */}
                    <span className="text-3xl">📧</span>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">
                      Keringit newsletter · August 25, 2025
                    </div>
                    <div className="font-semibold text-white text-lg mb-1">
                      Tariff chaos, decoded <span className="ml-1">🇺🇸</span>
                    </div>
                    <div className="text-gray-400 text-sm">
                      Keringit's new features are here — and the AI landscape is
                      changing. We break down what it means for you.
                    </div>
                  </div>
                </div>
              </div>
              {/* Right: Weekly insights text */}
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                  Weekly insights.
                </h2>
                <p className="text-lg text-gray-400 max-w-lg">
                  Start each week ahead. Every Monday, get personalized insights
                  on your agents, updates, and market-moving stories directly in
                  your inbox.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Keringit big text */}
      <section className="py-20 w-full text-center">
        <h1 className="text-[25vw] font-bold mb-8 bg-gradient-to-r from-gray-800/30 via-gray-600/20 to-gray-300/10 bg-clip-text text-transparent leading-none ">
          Keringit
        </h1>
      </section>
      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-black/40 to-black/20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Loved by developers worldwide
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Join thousands of developers who've transformed their workflow
              with Keringit
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-gray-950/30 backdrop-blur-sm border-gray-800/50 hover:border-blue-500/30 transition-all duration-300 h-full p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400 font-semibold text-sm">
                        {testimonial.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500/10 to-blue-500/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to build the future?
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of developers who are already building faster,
              smarter, and more efficiently with Keringit
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg"
              >
                Start Building Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-16 bg-black/40 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <Logo />
              <p className="text-gray-400 mt-4 max-w-xs">
                Transform natural language into production-ready AI agents. No
                code required.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaXTwitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaDiscord className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800/50 pt-8 text-center text-gray-400">
            <p>© 2024 Keringit. All rights reserved.</p>
            <div className="flex justify-center items-center gap-4 mt-4 text-sm">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Privacy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Terms
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
