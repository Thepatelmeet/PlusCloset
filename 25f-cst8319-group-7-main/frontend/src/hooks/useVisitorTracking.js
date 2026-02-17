import { useEffect } from 'react';
import axios from 'axios';
import { getApiBase } from '../config/api';

/**
 * Custom hook to track visitor activity
 * Automatically tracks page visits when component mounts
 */
export const useVisitorTracking = () => {
  useEffect(() => {
    // Track visitor on component mount
    trackVisitor();
  }, []);

  const trackVisitor = async () => {
    try {
      await axios.post(`${getApiBase()}/api/visitor/track`, {}, {
        withCredentials: true
      });
    } catch (error) {
      // Fail silently - don't disrupt user experience
      console.debug('Visitor tracking skipped');
    }
  };

  const trackBuyer = async () => {
    try {
      await axios.post(`${getApiBase()}/api/visitor/track-buyer`, {}, {
        withCredentials: true
      });
    } catch (error) {
      console.debug('Buyer tracking skipped');
    }
  };

  return { trackBuyer };
};
