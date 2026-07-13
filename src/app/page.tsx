"use client";

import React, { useState, useEffect } from 'react';
import { AtlasNav } from '@/components/atlas-nav';
import { HeroSection } from '@/components/hero-section';
import { FeaturesGrid } from '@/components/feature-card';
import { PrivacyPromise } from '@/components/privacy-promise';
import { Footer } from '@/components/footer';
import { AIAssistantPanel } from '@/components/ai-assistant-panel';
import { PrivacyDashboard } from '@/components/privacy-dashboard';

export default function Home() {
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [privacyDashboardOpen, setPrivacyDashboardOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('https://atlas.browser/welcome');
  const [trackersBlocked, setTrackersBlocked] = useState(47);
  const [privacyScore, setPrivacyScore] = useState(9.8);

  // Simulate real-time tracker blocking
  useEffect(() => {
    const interval = setInterval(() => {
      setTrackersBlocked(prev => prev + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-black text-white overflow-hidden font-sans">
      {/* Navigation */}
      <AtlasNav
        currentUrl={currentUrl}
        setCurrentUrl={setCurrentUrl}
        aiPanelOpen={aiPanelOpen}
        setAiPanelOpen={setAiPanelOpen}
        privacyDashboardOpen={privacyDashboardOpen}
        setPrivacyDashboardOpen={setPrivacyDashboardOpen}
        trackersBlocked={trackersBlocked}
        privacyScore={privacyScore}
      />

      {/* Main Content */}
      <div className="relative flex-1 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-y-auto">
          {/* Hero Section */}
          <HeroSection />
          
          {/* Features Section */}
          <FeaturesGrid />
          
          {/* Privacy Promise Section */}
          <PrivacyPromise />
          
          {/* Footer */}
          <Footer />
        </div>

        {/* AI Assistant Panel */}
        <AIAssistantPanel
          isOpen={aiPanelOpen}
          onClose={() => setAiPanelOpen(false)}
        />

        {/* Privacy Dashboard Modal */}
        <PrivacyDashboard
          isOpen={privacyDashboardOpen}
          onClose={() => setPrivacyDashboardOpen(false)}
        />
      </div>
    </div>
  );
}