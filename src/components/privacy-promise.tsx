"use client";

import React from 'react';
import { CheckCircle, Lock, Eye, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface PrivacyPromiseProps {
  className?: string;
}

export function PrivacyPromise({ className }: PrivacyPromiseProps) {
  const promises = [
    { icon: Lock, title: 'No Data Collection', description: 'Zero personal data stored' },
    { icon: Eye, title: 'No User Tracking', description: 'Anonymous by design' },
    { icon: Shield, title: 'Open Source', description: 'Transparent and auditable' }
  ];

  return (
    <div className={cn("px-8 py-20 bg-gradient-to-r from-purple-900/20 to-blue-900/20", className)}>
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
          {promises.map((promise, index) => {
            const IconComponent = promise.icon;
            return (
              <Card key={index} className="bg-black/30 border-gray-600">
                <CardContent className="p-6 text-center">
                  <IconComponent className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-white mb-2">{promise.title}</h4>
                  <p className="text-gray-400">{promise.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}