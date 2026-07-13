import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Shield,
  Bot,
  X,
  Minimize2,
  Square,
  FileText,
  Globe,
  Lightbulb,
  Lock,
  CheckCircle,
  MessageCircle,
  AlertTriangle,
  Wifi,
  Eye
} from 'lucide-react';

const AtlasBrowser = () => {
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

  const handleUrlSubmit = (e) => {
    if (e.key === 'Enter') {
      console.log('Navigating to:', e.target.value);
      setCurrentUrl(e.target.value);
    }
  };

  const aiFeatures = [
    { icon: FileText, title: '📝 Summarize Page', desc: 'Get key points from this webpage' },
    { icon: Globe, title: '🌐 Translate', desc: 'Translate page to any language' },
    { icon: Lightbulb, title: '💡 Explain', desc: 'Understand complex content' },
    { icon: Lock, title: '🔒 Privacy Check', desc: 'Analyze site\'s privacy practices' },
    { icon: CheckCircle, title: '✓ Fact Check', desc: 'Verify claims on this page' },
    { icon: MessageCircle, title: '💬 Chat with AI', desc: 'Ask anything about this page' }
  ];

  return (
    <div className="h-screen bg-black text-white overflow-hidden font-sans">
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
            <button className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-md flex items-center justify-center transition-colors">
              <ArrowLeft className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-md flex items-center justify-center transition-colors">
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-8 h-8 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-md flex items-center justify-center transition-colors">
              <RotateCcw className="w-4 h-4 text-gray-400" />
            </button>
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

            <button
              onClick={() => setAiPanelOpen(!aiPanelOpen)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-7 h-7 bg-gradient-to-br from-purple-500 to-blue-600 rounded-md flex items-center justify-center hover:scale-110 transition-transform"
            >
              <Bot className="w-4 h-4 text-white" />
            </button>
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

        <button
          onClick={() => setPrivacyDashboardOpen(true)}
          className="flex items-center gap-2 bg-blue-900/20 rounded-full px-3 py-1 border border-blue-500/30 hover:bg-blue-900/30 transition-colors cursor-pointer"
        >
          <Wifi className="w-3 h-3 text-blue-400" />
          <span className="text-xs text-blue-400">VPN: Active (3 hops)</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="relative flex-1 overflow-hidden">
        {/* Enhanced Landing Page Content */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-y-auto">
          {/* Hero Section */}
          <div className="min-h-screen flex items-center justify-center px-8">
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
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg">
                  Download Atlas
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-gray-600 text-white font-semibold rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300">
                  Watch Demo
                </button>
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

          {/* Features Section */}
          <div className="px-8 py-20">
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
                {[
                  { 
                    icon: '🛡️', 
                    name: 'Military-Grade Encryption', 
                    desc: 'AES-256 encryption protects every bit of data',
                    color: 'from-green-500 to-emerald-600'
                  },
                  { 
                    icon: '🤖', 
                    name: 'AI Assistant', 
                    desc: 'Claude-powered AI helps you browse smarter',
                    color: 'from-purple-500 to-blue-600'
                  },
                  { 
                    icon: '👁️', 
                    name: 'Zero Tracking', 
                    desc: 'Block all trackers and fingerprinting attempts',
                    color: 'from-red-500 to-pink-600'
                  },
                  { 
                    icon: '⚡', 
                    name: 'Lightning Fast', 
                    desc: 'Optimized engine delivers blazing speed',
                    color: 'from-yellow-500 to-orange-600'
                  },
                  { 
                    icon: '🔐', 
                    name: 'Onion Routing', 
                    desc: 'Multi-hop connections for ultimate anonymity',
                    color: 'from-indigo-500 to-purple-600'
                  },
                  { 
                    icon: '🌍', 
                    name: 'Global VPN', 
                    desc: 'Access any content from anywhere securely',
                    color: 'from-blue-500 to-cyan-600'
                  }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="group p-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">{feature.name}</h3>
                      <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                    </div>
                    <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Promise Section */}
          <div className="px-8 py-20 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-green-900/30 border border-green-500/30 rounded-full">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Privacy Guaranteed</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                Your Data Stays Yours
              </h2>
              
              <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                We don't collect, store, or sell your data. Ever. Atlas is built on the principle 
                that privacy is a fundamental right, not a premium feature.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: Lock, title: 'No Data Collection', desc: 'Zero personal data stored' },
                  { icon: Eye, title: 'No User Tracking', desc: 'Anonymous by design' },
                  { icon: Shield, title: 'Open Source', desc: 'Transparent and auditable' }
                ].map((promise, index) => {
                  const IconComponent = promise.icon;
                  return (
                    <div key={index} className="p-6 bg-black/30 rounded-xl border border-gray-600">
                      <IconComponent className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                      <h4 className="text-lg font-semibold text-white mb-2">{promise.title}</h4>
                      <p className="text-gray-400">{promise.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* AI Assistant Panel */}
        <div className={`absolute right-0 top-0 h-full w-80 bg-gradient-to-b from-gray-900 to-gray-800 border-l border-gray-600 transform transition-transform duration-300 ${
          aiPanelOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">Atlas AI Assistant</h3>
                <p className="text-sm opacity-90">Powered by Claude</p>
              </div>
              <button
                onClick={() => setAiPanelOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-5 space-y-3 overflow-y-auto h-full pb-20">
            {aiFeatures.map((feature, index) => (
              <div
                key={index}
                className="p-4 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700 transition-all duration-200 hover:-translate-x-1 border border-gray-600 hover:border-purple-500"
                onClick={() => alert(`${feature.title} feature activated!\n\nThis would ${feature.title.toLowerCase()} the current page content using Claude AI while maintaining complete privacy.`)}
              >
                <div className="font-medium text-white mb-1">{feature.title}</div>
                <div className="text-sm text-gray-400">{feature.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Dashboard Modal */}
        {privacyDashboardOpen && (
          <>
            <div
              className="absolute inset-0 bg-black/70 z-40"
              onClick={() => setPrivacyDashboardOpen(false)}
            />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 bg-gray-900 rounded-xl border border-gray-600 p-6 z-50">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-white">Privacy Dashboard</h2>
                <button
                  onClick={() => setPrivacyDashboardOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Encryption Level', value: 'AES-256', color: 'text-green-400' },
                  { label: 'Connection Hops', value: '3 nodes', color: 'text-blue-400' },
                  { label: 'Fingerprint Protection', value: 'Active', color: 'text-green-400' },
                  { label: 'Cookies Blocked', value: '127', color: 'text-yellow-400' },
                  { label: 'Scripts Blocked', value: '23', color: 'text-orange-400' },
                  { label: 'Data Saved', value: '3.2 MB', color: 'text-purple-400' }
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0">
                    <span className="text-gray-300">{stat.label}</span>
                    <span className={`font-semibold ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-medium">Security Status: Excellent</span>
                </div>
                <p className="text-sm text-gray-300">All security features are active and protecting your privacy.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AtlasBrowser;
