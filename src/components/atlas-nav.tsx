"use client";

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Shield,
  Bot,
  X,
  Wifi
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AtlasNavProps {
  currentUrl: string;
  setCurrentUrl: (url: string) => void;
  aiPanelOpen: boolean;
  setAiPanelOpen: (open: boolean) => void;
  privacyDashboardOpen: boolean;
  setPrivacyDashboardOpen: (open: boolean) => void;
  trackersBlocked: number;
  privacyScore: number;
}

export function AtlasNav({
  currentUrl,
  setCurrentUrl,
  aiPanelOpen,
  setAiPanelOpen,
  privacyDashboardOpen,
  setPrivacyDashboardOpen,
  trackersBlocked,
  privacyScore
}: AtlasNavProps) {
  const handleUrlSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      console.log('Navigating to:', e.currentTarget.value);
      setCurrentUrl(e.currentTarget.value);
    }
  };

  return (
    <>
      {/* Title Bar */}
      <div className="h-8 bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-between px-3 border-b border-gray-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 cursor-pointer transition-colors" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 cursor-pointer transition-colors" />
          <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 cursor-pointer transition-colors" />
        </div>

        <div className="flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
          <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-blue-600 rounded" />
          <span className="text-xs text-gray-400">Atlas Browser - Secure & Private</span>
        </div>
      </div>

      {/* Navigation & URL Bar */}
      <div className="bg-gray-950 border-b border-gray-700">
        <div className="flex items-center gap-3 p-2">
          {/* Navigation Buttons */}
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border-gray-600"
            >
              <ArrowLeft className="w-4 h-4 text-gray-400" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border-gray-600"
            >
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border-gray-600"
            >
              <RotateCcw className="w-4 h-4 text-gray-400" />
            </Button>
          </div>

          {/* URL Bar */}
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2 bg-green-900/20 border border-green-500 rounded px-2 py-1">
              <Shield className="w-3 h-3 text-green-400" />
              <span className="text-xs text-green-400 font-medium">Secure</span>
            </div>

            <input
              type="text"
              value={currentUrl}
              onChange={(e) => setCurrentUrl(e.target.value)}
              onKeyPress={handleUrlSubmit}
              className="w-full h-9 bg-gray-800 border border-gray-600 rounded-lg pl-24 pr-12 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
            />

            <Button
              onClick={() => setAiPanelOpen(!aiPanelOpen)}
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-7 h-7 bg-gradient-to-br from-purple-500 to-blue-600 rounded-md hover:scale-110 transition-transform"
            >
              <Bot className="w-4 h-4 text-white" />
            </Button>
          </div>
        </div>
      </div>

      {/* Feature Bar */}
      <div className="bg-gray-900 px-3 py-2 border-b border-gray-700 flex items-center gap-4">
        <div className="flex items-center gap-2 bg-green-900/20 rounded-full px-3 py-1 border border-green-500/30">
          <span className="text-xs text-gray-300">Privacy Score:</span>
          <span className="text-xs text-green-400 font-bold">{privacyScore}/10</span>
        </div>

        <div className="flex items-center gap-2 bg-red-900/20 rounded-full px-3 py-1 border border-red-500/30">
          <Shield className="w-3 h-3 text-red-400" />
          <span className="text-xs text-red-400">Trackers Blocked: {trackersBlocked}</span>
        </div>

        <Button
          onClick={() => setPrivacyDashboardOpen(true)}
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 bg-blue-900/20 rounded-full px-3 py-1 border border-blue-500/30 hover:bg-blue-900/30 h-auto"
        >
          <Wifi className="w-3 h-3 text-blue-400" />
          <span className="text-xs text-blue-400">VPN: Active (3 hops)</span>
        </Button>
      </div>
    </>
  );
}