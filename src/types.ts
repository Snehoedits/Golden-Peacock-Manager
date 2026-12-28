export interface Review {
  id: string;
  google_review_id: string;
  reviewer_name: string;
  reviewer_photo_url?: string;
  rating: number;
  comment: string;
  review_date: string;
  reply_status: 'pending' | 'replied' | 'failed' | 'skipped';
  generated_response?: string;
  published_response?: string | null;
  published_at?: string | null;
  language_detected?: string;
}

export interface BusinessAccount {
  account_id: string;
  account_name: string;
  location_id: string;
  location_name: string;
  address: string;
  is_connected: boolean;
  connected_at: string;
  api_status: string;
}

export interface AutomationSettings {
  auto_sync_enabled: boolean;
  sync_interval_minutes: number;
  auto_reply_enabled: boolean;
  auto_reply_min_rating: number;
  default_language: 'en' | 'bn';
  telegram_notifications_enabled: boolean;
  telegram_bot_token: string;
  telegram_chat_id: string;
  emergency_stop: boolean;
}

export interface ReviewTemplate {
  id: string;
  rating: number;
  language: 'en' | 'bn';
  template_text: string;
}

export interface ActivityLog {
  id: string;
  event_type: string;
  description: string;
  severity: 'info' | 'success' | 'warning' | 'error';
  created_at: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'review' | 'reply_success' | 'reply_failed' | 'system';
  is_read: boolean;
  created_at: string;
}
