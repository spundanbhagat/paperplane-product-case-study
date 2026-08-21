export type AnalyticsEventName =
  | 'homepage_cta_clicked'
  | 'trip_started'
  | 'destination_selected'
  | 'family_details_completed'
  | 'preferences_completed'
  | 'trip_submitted'
  | 'results_viewed'
  | 'hotel_viewed'
  | 'hotel_compared'
  | 'concierge_started'
  | 'lead_submitted';

export interface AnalyticsEvent {
  id: string;
  eventName: AnalyticsEventName;
  properties?: Record<string, any>;
  timestamp: string;
}

const STORAGE_KEY = 'familystay_analytics_events';

class AnalyticsService {
  private events: AnalyticsEvent[] = [];
  private listeners: ((events: AnalyticsEvent[]) => void)[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          this.events = JSON.parse(stored);
        }
      } catch (e) {
        console.warn('Could not load stored analytics events', e);
      }
    }
  }

  public track(eventName: AnalyticsEventName, properties?: Record<string, any>) {
    const event: AnalyticsEvent = {
      id: Math.random().toString(36).substring(2, 9),
      eventName,
      properties,
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

    this.events.unshift(event);
    if (this.events.length > 50) this.events.pop();

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
      } catch (e) {}

      // Formatted console logging for developers/evaluators
      console.log(
        `%c[FamilyStay Analytics]%c ${eventName}`,
        'background: #1F4E3D; color: #FAF7F2; padding: 2px 6px; border-radius: 4px; font-weight: bold;',
        'color: #C85A32; font-weight: 600;',
        properties || {}
      );
    }

    this.listeners.forEach(fn => fn([...this.events]));
  }

  public getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  public subscribe(fn: (events: AnalyticsEvent[]) => void) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  public clear() {
    this.events = [];
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.listeners.forEach(fn => fn([]));
  }
}

export const analytics = new AnalyticsService();
