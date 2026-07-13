"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <div className={cn("min-h-screen flex items-center justify-center px-8", className)}>
      <div className="text-center max-w-4xl">
        {/* Main Hero */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-purple-900/20 border border-purple-500/30 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-purple-300">Now Available - Private Beta</span>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Atlas Browser
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            Your Digital Fortress
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience the internet as it was meant to be: private, secure, and intelligent. 
            Atlas combines military-grade privacy with AI assistance for the ultimate browsing experience.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button 
            size="lg"
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Download Atlas
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="px-8 py-4 bg-transparent border-2 border-gray-600 text-white font-semibold rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300"
          >
            Watch Demo
          </Button>
        </div>

        {/* Feature Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {[
            { number: '10M+', label: 'Trackers Blocked' },
            { number: '256-bit', label: 'Encryption' },
            { number: '50+', label: 'Countries' },
            { number: '99.9%', label: 'Uptime' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}