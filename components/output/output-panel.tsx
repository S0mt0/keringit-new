"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Eye,
  Download,
  Copy,
  Terminal,
  FileText,
  Maximize2,
  MoreHorizontal,
  RefreshCw,
  Play,
  Square,
  Settings,
  Share,
  ExternalLink,
  Database,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Message, Project } from "@/lib/hooks";

interface OutputPanelProps {
  messages: Message[];
  currentProject: Project | null;
  isLoading: boolean;
}

const sampleCode = `// Smart Contract: Decentralized Exchange
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MoolahDEX is ReentrancyGuard, Ownable {
    struct Pool {
        address tokenA;
        address tokenB;
        uint256 reserveA;
        uint256 reserveB;
        uint256 totalLiquidity;
        mapping(address => uint256) liquidity;
    }
    
    mapping(bytes32 => Pool) public pools;
    mapping(address => bool) public supportedTokens;
    
    event PoolCreated(address indexed tokenA, address indexed tokenB, bytes32 poolId);
    event LiquidityAdded(bytes32 indexed poolId, address indexed provider, uint256 amountA, uint256 amountB);
    event Swap(bytes32 indexed poolId, address indexed trader, address tokenIn, uint256 amountIn, uint256 amountOut);
    
    function createPool(address _tokenA, address _tokenB) external returns (bytes32) {
        require(_tokenA != _tokenB, "Identical tokens");
        require(supportedTokens[_tokenA] && supportedTokens[_tokenB], "Unsupported token");
        
        bytes32 poolId = keccak256(abi.encodePacked(_tokenA, _tokenB));
        require(pools[poolId].tokenA == address(0), "Pool exists");
        
        pools[poolId].tokenA = _tokenA;
        pools[poolId].tokenB = _tokenB;
        
        emit PoolCreated(_tokenA, _tokenB, poolId);
        return poolId;
    }
}`;

const sampleFiles = [
  {
    name: "MoolahDEX.sol",
    type: "solidity",
    size: "4.2 KB",
    status: "modified",
    icon: Code,
  },
  {
    name: "LiquidityPool.sol",
    type: "solidity",
    size: "2.8 KB",
    status: "new",
    icon: Code,
  },
  {
    name: "deploy.js",
    type: "javascript",
    size: "856 B",
    status: "modified",
    icon: FileText,
  },
  {
    name: "package.json",
    type: "json",
    size: "1.1 KB",
    status: "clean",
    icon: Settings,
  },
];

export function OutputPanel({
  messages,
  currentProject,
  isLoading,
}: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState("preview");
  const [isRunning, setIsRunning] = useState(false);
  const [deployProgress, setDeployProgress] = useState(0);

  const handleRun = () => {
    setIsRunning(true);
    setDeployProgress(0);

    const interval = setInterval(() => {
      setDeployProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Output Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-900 bg-black">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white font-semibold">
              {currentProject?.name || "React Dashboard"}
            </span>
          </div>
          <Badge
            variant="secondary"
            className="bg-blue-500/20 text-blue-300 border-blue-500/30 capitalize"
          >
            {currentProject?.type || "Web"}
          </Badge>
          <Badge
            variant="secondary"
            className="bg-green-500/20 text-green-300 border-green-500/30"
          >
            Live Preview
          </Badge>
        </div>

        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
            onClick={handleRun}
            disabled={isRunning}
          >
            {isRunning ? (
              <Square className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <Share className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <Download className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      {isRunning && (
        <div className="px-4 py-2 border-b border-gray-900">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Building...</span>
            <Progress value={deployProgress} className="flex-1 h-2" />
            <span className="text-sm text-gray-400">{deployProgress}%</span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="h-full flex flex-col"
        >
          <div className="px-4 pt-3 border-b border-gray-900">
            <TabsList className=" border border-gray-800 h-9">
              <TabsTrigger
                value="preview"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-sm h-7 cursor-pointer"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </TabsTrigger>
              <TabsTrigger
                value="code"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-sm h-7 cursor-pointer"
              >
                <Code className="w-4 h-4 mr-2" />
                Code
              </TabsTrigger>
              <TabsTrigger
                value="files"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-sm h-7 cursor-pointer"
              >
                <FileText className="w-4 h-4 mr-2" />
                Files
              </TabsTrigger>
              <TabsTrigger
                value="database"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-sm h-7 cursor-pointer"
              >
                <Database className="w-4 h-4 mr-2" />
                Database
              </TabsTrigger>
              <TabsTrigger
                value="terminal"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-sm h-7 cursor-pointer"
              >
                <Terminal className="w-4 h-4 mr-2" />
                Terminal
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <TabsContent value="preview" className="h-full m-0 p-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Card className="h-full bg-white rounded-lg overflow-hidden shadow-lg border-2 border-gray-200">
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mx-auto">
                          <Eye className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            Live Preview
                          </h3>
                          <p className="text-gray-600">
                            Your application will appear here once generated
                          </p>
                          <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white">
                            Start Building
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="code" className="h-full m-0 p-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gray-950 border-gray-800 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-300 font-mono">
                          MoolahDEX.sol
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-orange-500/20 text-orange-300"
                        >
                          Solidity
                        </Badge>
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                        >
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="h-full overflow-auto">
                      <pre className="text-sm text-gray-300 font-mono leading-relaxed p-4">
                        <code>{sampleCode}</code>
                      </pre>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="files" className="h-full m-0 p-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gray-950 border-gray-800">
                    <div className="p-4 border-b border-gray-800">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-semibold">
                          Project Files
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-green-500/20 text-green-300"
                        >
                          {sampleFiles.length} files
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4 space-y-2 overflow-y-auto">
                      {sampleFiles.map((file, index) => (
                        <motion.div
                          key={file.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50 hover:bg-gray-900 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                              <file.icon className="w-4 h-4 text-gray-300" />
                            </div>
                            <div>
                              <div className="text-white text-sm font-medium">
                                {file.name}
                              </div>
                              <div className="text-gray-400 text-xs">
                                {file.size}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="secondary"
                              className={`text-xs ${
                                file.status === "modified"
                                  ? "bg-orange-500/20 text-orange-300"
                                  : file.status === "new"
                                  ? "bg-green-500/20 text-green-300"
                                  : "bg-gray-500/20 text-gray-300"
                              }`}
                            >
                              {file.status}
                            </Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                            >
                              <MoreHorizontal className="w-3 h-3" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="database" className="h-full m-0 p-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gray-950 border-gray-800">
                    <div className="p-4 border-b border-gray-800">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-semibold">
                          Database Schema
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="bg-blue-500/20 text-blue-300"
                          >
                            PostgreSQL
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-gray-400 hover:text-white"
                          >
                            <Cpu className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 h-full overflow-y-auto">
                      <div className="text-center text-gray-400 py-8">
                        <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>Database schema will appear here</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="terminal" className="h-full m-0 p-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gray-950 border-gray-800">
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-gray-300 font-mono">
                          Terminal
                        </span>
                        <Badge
                          variant="secondary"
                          className="bg-green-500/20 text-green-300"
                        >
                          Active
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                      >
                        <Settings className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="p-4 font-mono text-sm text-gray-300 h-full overflow-auto">
                      <div className="space-y-2">
                        <div className="text-green-400">
                          $ npm install @openzeppelin/contracts
                        </div>
                        <div className="text-gray-500">
                          ✓ Installing dependencies...
                        </div>
                        <div className="text-green-400">$ truffle compile</div>
                        <div className="text-gray-500">
                          Compiling your contracts...
                        </div>
                        <div className="text-gray-500">
                          ✓ Compilation successful
                        </div>
                        <div className="text-green-400">$ truffle test</div>
                        <div className="text-gray-500">Running tests...</div>
                        <div className="text-green-400">
                          ✓ All tests passed (5/5)
                        </div>
                        <div className="flex items-center gap-2 mt-4">
                          <span className="text-green-400">$</span>
                          <div className="w-2 h-4 bg-green-400 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
