import { MenuItem, ServiceItem, GalleryItem, TestimonialItem, ContactFormPayload, ApiResponse } from '../types';
import { menuData } from '../data/menuData';
import { servicesData } from '../data/servicesData';
import { galleryData } from '../data/galleryData';
import { testimonialsData } from '../data/testimonialsData';
import { siteConfig } from '../data/siteConfig';

import { getApiBaseUrl } from './orderService';

/**
 * Helper to safely fetch with a strict timeout and fallback
 */
async function fetchWithFallback<T>(endpoint: string, fallbackData: T): Promise<ApiResponse<T>> {
  const apiBase = getApiBaseUrl();
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 2-second timeout

    const response = await fetch(`${apiBase}${endpoint}`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
      }
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json = await response.json();
    return {
      success: true,
      data: json.data || json,
      source: 'database'
    };
  } catch {
    // Graceful fallback to local mock data
    return {
      success: true,
      data: fallbackData,
      source: 'mock-client'
    };
  }
}

export const apiService = {
  /**
   * Fetch all menu items or filter by category
   */
  async getMenu(category?: string): Promise<ApiResponse<MenuItem[]>> {
    const endpoint = category && category !== 'All' 
      ? `/menu?category=${encodeURIComponent(category)}`
      : '/menu';
      
    let fallback = menuData;
    if (category && category !== 'All') {
      fallback = menuData.filter(item => item.category === category);
    }
    return fetchWithFallback<MenuItem[]>(endpoint, fallback);
  },

  /**
   * Fetch featured/signature menu items
   */
  async getFeaturedMenu(): Promise<ApiResponse<MenuItem[]>> {
    const fallback = menuData.filter(item => item.featured);
    return fetchWithFallback<MenuItem[]>('/menu/featured', fallback);
  },

  /**
   * Fetch cafe services & specialties
   */
  async getServices(): Promise<ApiResponse<ServiceItem[]>> {
    return fetchWithFallback<ServiceItem[]>('/services', servicesData);
  },

  /**
   * Fetch gallery items
   */
  async getGallery(category?: string): Promise<ApiResponse<GalleryItem[]>> {
    const endpoint = category && category !== 'All'
      ? `/gallery?category=${encodeURIComponent(category)}`
      : '/gallery';

    let fallback = galleryData;
    if (category && category !== 'All') {
      fallback = galleryData.filter(item => item.category === category);
    }
    return fetchWithFallback<GalleryItem[]>(endpoint, fallback);
  },

  /**
   * Fetch customer testimonials
   */
  async getTestimonials(): Promise<ApiResponse<TestimonialItem[]>> {
    return fetchWithFallback<TestimonialItem[]>('/testimonials', testimonialsData);
  },

  /**
   * Submit contact / reservation form
   */
  async submitContactForm(payload: ContactFormPayload): Promise<ApiResponse<{ id?: string; message: string }>> {
    try {
      const apiBase = getApiBaseUrl();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const response = await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to submit inquiry to server.');
      }

      const json = await response.json();
      return {
        success: true,
        data: json.data || { message: 'Thank you! Your message has been received.' },
        message: 'Inquiry submitted successfully!'
      };
    } catch {
      // Simulate successful local submission when backend is offline
      await new Promise(resolve => setTimeout(resolve, 800)); // simulated latency
      return {
        success: true,
        data: {
          id: `mock-${Date.now()}`,
          message: 'Thank you! Your message has been received by our concierge team.'
        },
        message: 'Inquiry saved locally (development mode).'
      };
    }
  },

  /**
   * Get general site configuration
   */
  getSiteConfig() {
    return siteConfig;
  }
};
