"use client";

import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PrivacyDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function PrivacyDashboard({ isOpen, onClose, className }: PrivacyDashboardProps) {
  if (!isOpen) return null;

  const privacyStats = [
    { label: 'Encryption Level', value: 'AES-256', color: 'text-green-400' },
    { label: 'Connection Hops', value: '3 nodes', color: 'text-blue-400' },
    { label: 'Fingerprint Protection', value: 'Active', color: 'text-green-400' },
    { label: 'Cookies Blocked', value: '127', color: 'text-yellow-400' },
    { label: 'Scripts Blocked', value: '23', color: 'text-orange-400' },
    { label: 'Data Saved', value: '3.2 MB', color: 'text-purple-400' }
  ];

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 z-40"
        onClick={onClose}
      />
      <div className={cn(
        "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50",
        className
      )}>
        <Card className="w-96 bg-gray-900 border-gray-600">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl font-semibold text-white">
                Privacy Dashboard
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-gray-400 hover:text-white h-8 w-8"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-0">
            <div className="space-y-4 mb-6">
              {privacyStats.map((stat, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0"
                >
                  <span className="text-gray-300">{stat.label}</span>
                  <span className={cn("font-semibold", stat.color)}>{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Security Status: Excellent</span>
              </div>
              <p className="text-sm text-gray-300">
                All security features are active and protecting your privacy.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}