import './style.css';

import React, { useEffect, useRef } from 'react';
import { useNavigation } from 'expo-router';

import { useExternalScript } from '@/hooks/use-external-script';

export default function InstallPrompt() {
  const externalScript = 'https://cdn.boxpressd.com/lib/boxpressd-marketplace.js';
  const state = useExternalScript(externalScript);
  const ref = useRef(null);

  const navigation = useNavigation();

  useEffect(() => {
    // Optionally hide the top navigation bar
    navigation.setOptions({
      headerShown: false,
      tabBarStyle: { display: 'none' },
    });
  }, [navigation]);

  useEffect(() => {
    if (state === 'ready') {
      const el = ref.current || document.getElementById('boxpressd-listing');

      if (!el) {
        console.warn('Marketplace container not found');
        return;
      }

      requestAnimationFrame(() => {
        setTimeout(() => {
          // @ts-ignore
          window.MarketPlaceListing(el);
        }, 200);
      });
    }
  }, [state]);
  return <div ref={ref} id="boxpressd-listing" />;
}
