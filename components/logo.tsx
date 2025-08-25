import Link from "next/link";
import { Terminal } from "lucide-react";

import { Badge } from "./ui/badge";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="w-9 h-9 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl flex items-center justify-center border border-zinc-700/50 shadow-lg">
        <Terminal className="w-5 h-5 text-white" />
      </div>
      <span className="text-xl font-bold text-white tracking-tight">
        keringit
      </span>
      <Badge
        variant="outline"
        className="text-xs font-medium border-zinc-600 text-zinc-400 bg-zinc-900/50"
      >
        BETA
      </Badge>
    </Link>
  );
};
