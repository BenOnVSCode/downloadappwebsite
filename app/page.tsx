'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Detect user's OS
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    const platform = navigator.platform || (window as any).userAgentData?.platform || '';
    
    // Check for iOS (iPhone, iPad, iPod)
    // Check for iPad on iOS 13+ (which reports as Macintosh)
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) || 
                  (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    
    if (isIOS && !(window as any).MSStream) {
      window.location.href = 'https://apps.apple.com/ma/app/carilya/id6744653551';
      return;
    }
    
    // Check for Android
    if (/android/i.test(userAgent)) {
      window.location.href = 'https://play.google.com/store/apps/details?id=com.incharge.carilya';
      return;
    }
    
    // If neither Android nor iOS, redirect to Google Play as default
    window.location.href = 'https://play.google.com/store/apps/details?id=com.incharge.carilya';
  }, []);

  // Show a loading message while redirecting
  return null
}
