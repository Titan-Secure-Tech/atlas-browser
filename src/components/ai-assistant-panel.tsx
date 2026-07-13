"use client";

import React from 'react';
import { X, FileText, Globe, Lightbulb, Lock, CheckCircle, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AIAssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function AIAssistantPanel({ isOpen, onClose, className }: AIAssistantPanelProps) {
  const aiFeatures = [
    { icon: FileText, title: '📝 Summarize Page', description: 'Get key points from this webpage' },
    { icon: Globe, title: '🌐 Translate', description: 'Translate page to any language' },
    { icon: Lightbulb, title: '💡 Explain', description: 'Understand complex content' },
    { icon: Lock, title: '🔒 Privacy Check', description: 'Analyze site\'s privacy practices' },
    { icon: CheckCircle, title: '✓ Fact Check', description: 'Verify claims on this page' },
    { icon: MessageCircle, title: '💬 Chat with AI', description: 'Ask anything about this page' }
  ];

  const handleFeatureClick = (feature: typeof aiFeatures[0]) => {
    alert(`${feature.title} feature activated!\n\nThis would ${feature.title.toLowerCase()} the current page content using Claude AI while maintaining complete privacy.`);
  };

  return (
    <div className={cn(
      `fixed right-0 top-0 h-full w-80 bg-gradient-to-b from-gray-900 to-gray-800 border-l border-gray-600 transform transition-transform duration-300 z-30`,
      isOpen ? 'translate-x-0' : 'translate-x-full',
      className
    )}>
      {/* Header */}
      <div className="p-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">Atlas AI Assistant</h3>
            <p className="text-sm opacity-90">Powered by Claude</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white/70 hover:text-white hover:bg-white/10 h-8 w-8"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Features */}
      <div className="p-5 space-y-3 overflow-y-auto h-full pb-20">
        {aiFeatures.map((feature, index) => (
          <Card
            key={index}
            className="bg-gray-800 border-gray-600 hover:border-purple-500 cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:-translate-x-1"
            onClick={() => handleFeatureClick(feature)}
          >
            <CardContent className="p-4">
              <div className="font-medium text-white mb-1">{feature.title}</div>
              <div className="text-sm text-gray-400">{feature.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}