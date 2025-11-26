'use client';

import { Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const scrollToTool = () => {
    document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <img src="/favicon.svg" alt="ColorMerge Logo" className="w-9 h-9" />
          <span className="text-xl font-bold tracking-tight">ColorMerge</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#tool"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Tool
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            How it Works
          </a>
        </nav>

        <Button onClick={scrollToTool} className="rounded-full px-6">
          Try for free
        </Button>
      </div>
    </header>
  );
}
