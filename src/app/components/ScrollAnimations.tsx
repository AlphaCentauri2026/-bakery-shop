'use client';

import { useEffect } from 'react';
import { initAllAnimations } from '../utils/scrollAnimations';

export default function ScrollAnimations() {
  useEffect(() => {
    // Initialize all scroll animations when component mounts
    const cleanup = initAllAnimations();

    // Cleanup function to remove event listeners
    return cleanup;
  }, []);

  // This component doesn't render anything visible
  return null;
}
