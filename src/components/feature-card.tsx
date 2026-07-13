"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: string;
  name: string;
  description: string;
  gradient: string;
  className?: string;
}

export function FeatureCard({ 
  icon, 
  name, 
  description, 
  gradient, 
  className 
}: FeatureCardProps) {
  return (
    <Card className={cn(
      "group p-8 bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer",
      className
    )}>
      <CardContent className="p-0">
        <div className="mb-6">
          <div className={cn(
            "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300",
            gradient
          )}>
            {icon}
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">{name}</h3>
          <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </CardContent>
    </Card>
  );
}

interface FeaturesGridProps {
  className?: string;
}

export function FeaturesGrid({ className }: FeaturesGridProps) {
  const features = [
    { 
      icon: '🛡️', 
      name: 'Military-Grade Encryption', 
      description: 'AES-256 encryption protects every bit of data',
      gradient: 'from-green-500 to-emerald-600'
    },
    { 
      icon: '🤖', 
      name: 'AI Assistant', 
      description: 'Claude-powered AI helps you browse smarter',
      gradient: 'from-purple-500 to-blue-600'
    },
    { 
      icon: '👁️', 
      name: 'Zero Tracking', 
      description: 'Block all trackers and fingerprinting attempts',
      gradient: 'from-red-500 to-pink-600'
    },
    { 
      icon: '⚡', 
      name: 'Lightning Fast', 
      description: 'Optimized engine delivers blazing speed',
      gradient: 'from-yellow-500 to-orange-600'
    },
    { 
      icon: '🔐', 
      name: 'Onion Routing', 
      description: 'Multi-hop connections for ultimate anonymity',
      gradient: 'from-indigo-500 to-purple-600'
    },
    { 
      icon: '🌍', 
      name: 'Global VPN', 
      description: 'Access any content from anywhere securely',
      gradient: 'from-blue-500 to-cyan-600'
    }
  ];

  return (
    <div className={cn("px-8 py-20", className)}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Built for Privacy, Powered by AI
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every feature designed to protect your digital life while enhancing your browsing experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              name={feature.name}
              description={feature.description}
              gradient={feature.gradient}
            />
          ))}
        </div>
      </div>
    </div>
  );
}