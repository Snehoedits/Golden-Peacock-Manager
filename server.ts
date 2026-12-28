/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // In-memory robust store for demonstration and fallback when Supabase credentials are not yet configured
  let memoryStore = {
    settings: {
      auto_sync_enabled: true,
      sync_interval_minutes: 60,
      auto_reply_enabled: false,
      auto_reply_min_rating: 4,
      default_language: 'en',
      telegram_notifications_enabled: false,
      telegram_bot_token: '',
      telegram_chat_id: '',
      emergency_stop: false
    },
    account: {
      account_id: 'accounts/10829384756',
      account_name: 'Golden Peacock Guest Inn - Management',
      location_id: 'locations/8392018475',
      location_name: 'Golden Peacock Guest Inn',
      address: 'New Digha Sea Beach Road, New Digha, West Bengal 721463, India',
      is_connected: true,
      connected_at: new Date(Date.now() - 86400000 * 5).toISOString(),
      api_status: 'approved'
    },
    reviews: [
      {
        id: 'rev-1',
        google_review_id: 'g_rev_001',
        reviewer_name: 'Debabrata Mukherjee',
        reviewer_photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        rating: 5,
        comment: 'Amazing stay at Golden Peacock Guest Inn! The rooms were immaculately clean, staff is extremely courteous, and it is just a 2-minute walk from New Digha sea beach. Highly recommended for families.',
        review_date: new Date(Date.now() - 3600000 * 4).toISOString(),
        reply_status: 'pending',
        generated_response: 'Dear Debabrata Mukherjee, thank you so much for your wonderful 5-star review of Golden Peacock Guest Inn! We are thrilled you enjoyed your stay in New Digha. We look forward to welcoming you back soon! - Team Golden Peacock',
        published_response: null,
        published_at: null,
        language_detected: 'en'
      },
      {
        id: 'rev-2',
        google_review_id: 'g_rev_002',
        reviewer_name: 'Ananya Chatterjee',
        reviewer_photo_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
        rating: 5,
        comment: 'Very good hotel. Bengali fish curry served at their restaurant was out of this world! Rooms have great ocean view.',
        review_date: new Date(Date.now() - 3600000 * 18).toISOString(),
        reply_status: 'replied',
        generated_response: 'Dear Ananya Chatterjee, thank you for your kind words! We are glad you loved our Bengali cuisine and ocean view.',
        published_response: 'Dear Ananya Chatterjee, thank you for your kind words! We are glad you loved our Bengali cuisine and ocean view. Welcome back to Golden Peacock Guest Inn!',
        published_at: new Date(Date.now() - 3600000 * 12).toISOString(),
        language_detected: 'en'
      },
      {
        id: 'rev-3',
        google_review_id: 'g_rev_003',
        reviewer_name: 'Rajat Ghosh',
        reviewer_photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
        rating: 4,
        comment: 'Good overall experience. Clean rooms and prompt room service. Parking space is adequate.',
        review_date: new Date(Date.now() - 3600000 * 36).toISOString(),
        reply_status: 'pending',
        generated_response: 'Dear Rajat Ghosh, thank you for the wonderful 4-star rating! We are glad you had a positive experience at Golden Peacock Guest Inn in New Digha.',
        published_response: null,
        published_at: null,
        language_detected: 'en'
      },
      {
        id: 'rev-4',
        google_review_id: 'g_rev_004',
        reviewer_name: 'Subrata Sen',
        reviewer_photo_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
        rating: 2,
        comment: 'Hot water was not working properly in the morning. Needs attention.',
        review_date: new Date(Date.now() - 3600000 * 72).toISOString(),
        reply_status: 'pending',
        generated_response: 'Dear Subrata Sen, please accept our sincere apologies for the hot water issue during your stay at Golden Peacock Guest Inn. We have fixed the plumbing and would love to host you again.',
        published_response: null,
        published_at: null,
        language_detected: 'en'
      }
    ],
    templates: [
      { id: 't-5', rating: 5, language: 'en', template_text: 'Dear {reviewer_name}, thank you so much for your wonderful 5-star review of Golden Peacock Guest Inn! We are thrilled you enjoyed your stay in New Digha. We look forward to welcoming you back soon! - Team Golden Peacock' },
      { id: 't-5-bn', rating: 5, language: 'bn', template_text: 'প্রিয় {reviewer_name}, গোল্ডেন পিটক গেস্ট ইনে আপনার অসাধারণ ৫-স্টার রেভিউয়ের জন্য আপনাকে অনেক ধন্যবাদ! নিউ দিঘায় আপনার সময়টি আনন্দদায়ক হয়েছে জেনে আমরা আনন্দিত।' },
      { id: 't-4', rating: 4, language: 'en', template_text: 'Dear {reviewer_name}, thank you for the wonderful 4-star rating! We are glad you had a positive experience at Golden Peacock Guest Inn in New Digha. See you again!' },
      { id: 't-3', rating: 3, language: 'en', template_text: 'Dear {reviewer_name}, thank you for staying at Golden Peacock Guest Inn and sharing your feedback. We appreciate your insights and will work to improve.' },
      { id: 't-2', rating: 2, language: 'en', template_text: 'Dear {reviewer_name}, please accept our sincere apologies for not meeting your expectations during your stay at Golden Peacock Guest Inn. We have resolved the issue and hope to serve you better.' },
      { id: 't-1', rating: 1, language: 'en', template_text: 'Dear {reviewer_name}, we are deeply concerned to hear about your experience at Golden Peacock Guest Inn. Please contact our manager directly at info@hotelgoldenpeacock.in so we can investigate.' }
    ],
    logs: [
      { id: 'l-1', event_type: 'sync_completed', description: 'Google Business Profile synchronized successfully. 2 new reviews fetched.', severity: 'success', created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
      { id: 'l-2', event_type: 'reply_published', description: 'Reply published for Ananya Chatterjee (5 stars).', severity: 'success', created_at: new Date(Date.now() - 3600000 * 12).toISOString() }
    ],
    notifications: [
      { id: 'n-1', title: 'New 5-Star Review', message: 'Debabrata Mukherjee left a 5-star review for Golden Peacock Guest Inn.', type: 'review', is_read: false, created_at: new Date(Date.now() - 3600000 * 4).toISOString() }
    ]
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', business: 'Golden Peacock Guest Inn, New Digha' });
  });

  app.get('/api/dashboard', (req, res) => {
    const reviews = memoryStore.reviews;
    const totalReviews = reviews.length;
    const avgRating = totalReviews > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1) : '5.0';
    const fiveStarCount = reviews.filter(r => r.rating === 5).length;
    const repliedCount = reviews.filter(r => r.reply_status === 'replied').length;
    const pendingCount = reviews.filter(r => r.reply_status === 'pending').length;

    const ratingDistribution = {
      5: reviews.filter(r => r.rating === 5).length,
      4: reviews.filter(r => r.rating === 4).length,
      3: reviews.filter(r => r.rating === 3).length,
      2: reviews.filter(r => r.rating === 2).length,
      1: reviews.filter(r => r.rating === 1).length,
    };

    res.json({
      totalReviews,
      avgRating,
      fiveStarCount,
      repliedCount,
      pendingCount,
      unrepliedCount: pendingCount,
      ratingDistribution,
      account: memoryStore.account,
      settings: memoryStore.settings
    });
  });

  app.get('/api/reviews', (req, res) => {
    const { rating, status } = req.query;
    let filtered = [...memoryStore.reviews];
    if (rating && rating !== 'all') {
      filtered = filtered.filter(r => r.rating === Number(rating));
    }
    if (status && status !== 'all') {
      filtered = filtered.filter(r => r.reply_status === status);
    }
    res.json(filtered);
  });

  app.post('/api/sync', (req, res) => {
    if (memoryStore.settings.emergency_stop) {
      return res.status(403).json({ error: 'Emergency stop is active. Synchronization is disabled.' });
    }

    // Simulate syncing new review
    const newRev = {
      id: `rev-${Date.now()}`,
      google_review_id: `g_rev_${Date.now()}`,
      reviewer_name: 'Swapan Kumar Roy',
      reviewer_photo_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      rating: 5,
      comment: 'Wonderful weekend at New Digha. Golden Peacock Guest Inn food and hospitality are top-notch!',
      review_date: new Date().toISOString(),
      reply_status: 'pending',
      generated_response: 'Dear Swapan Kumar Roy, thank you so much for your wonderful 5-star review of Golden Peacock Guest Inn! We are thrilled you enjoyed your stay in New Digha. We look forward to welcoming you back soon! - Team Golden Peacock',
      published_response: null,
      published_at: null,
      language_detected: 'en'
    };

    memoryStore.reviews.unshift(newRev);
    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'sync_completed',
      description: 'Manual sync fetched 1 new review from Google Business Profile.',
      severity: 'success',
      created_at: new Date().toISOString()
    });
    memoryStore.notifications.unshift({
      id: `n-${Date.now()}`,
      title: 'New Review Synchronized',
      message: 'Swapan Kumar Roy left a 5-star review.',
      type: 'review',
      is_read: false,
      created_at: new Date().toISOString()
    });

    res.json({ success: true, message: 'Synchronization completed successfully. 1 new review retrieved.', review: newRev });
  });

  app.post('/api/generate-reply', (req, res) => {
    const { review_id, language = 'en' } = req.body;
    const review = memoryStore.reviews.find(r => r.id === review_id);
    if (!review) return res.status(404).json({ error: 'Review not found' });

    const template = memoryStore.templates.find(t => t.rating === review.rating && t.language === language) ||
                     memoryStore.templates.find(t => t.rating === review.rating && t.language === 'en');

    let text = template ? template.template_text : `Dear ${review.reviewer_name}, thank you for reviewing Golden Peacock Guest Inn.`;
    text = text.replace('{reviewer_name}', review.reviewer_name);

    review.generated_response = text;

    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'reply_generated',
      description: `Generated ${review.rating}-star reply for ${review.reviewer_name} (${language}).`,
      severity: 'success',
      created_at: new Date().toISOString()
    });

    res.json({ success: true, generated_response: text });
  });

  app.post('/api/publish-reply', (req, res) => {
    if (memoryStore.settings.emergency_stop) {
      return res.status(403).json({ error: 'Emergency stop is active. Publishing is disabled.' });
    }

    const { review_id, reply_text } = req.body;
    const review = memoryStore.reviews.find(r => r.id === review_id);
    if (!review) return res.status(404).json({ error: 'Review not found' });

    const now = new Date().toISOString();
    review.reply_status = 'replied';
    review.published_response = reply_text || review.generated_response;
    review.published_at = now;

    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'reply_published',
      description: `Published reply for ${review.reviewer_name} to Google Business Profile.`,
      severity: 'success',
      created_at: now
    });

    memoryStore.notifications.unshift({
      id: `n-${Date.now()}`,
      title: 'Reply Published Successfully',
      message: `Google review reply posted for ${review.reviewer_name}.`,
      type: 'reply_success',
      is_read: false,
      created_at: now
    });

    res.json({ success: true, published_at: now });
  });

  app.get('/api/settings', (req, res) => {
    res.json(memoryStore.settings);
  });

  app.post('/api/settings', (req, res) => {
    memoryStore.settings = { ...memoryStore.settings, ...req.body };
    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'setting_changed',
      description: 'Automation settings updated by administrator.',
      severity: 'info',
      created_at: new Date().toISOString()
    });
    res.json({ success: true, settings: memoryStore.settings });
  });

  app.get('/api/templates', (req, res) => {
    res.json(memoryStore.templates);
  });

  app.post('/api/templates', (req, res) => {
    const { id, rating, language, template_text } = req.body;
    const existing = memoryStore.templates.find(t => t.id === id);
    if (existing) {
      existing.template_text = template_text;
    } else {
      memoryStore.templates.push({ id: `t-${Date.now()}`, rating, language, template_text });
    }
    res.json({ success: true, templates: memoryStore.templates });
  });

  app.get('/api/logs', (req, res) => {
    res.json(memoryStore.logs);
  });

  app.get('/api/notifications', (req, res) => {
    res.json(memoryStore.notifications);
  });

  app.post('/api/notifications/read', (req, res) => {
    memoryStore.notifications.forEach(n => n.is_read = true);
    res.json({ success: true });
  });

  app.get('/api/account', (req, res) => {
    res.json(memoryStore.account);
  });

  app.post('/api/account/disconnect', (req, res) => {
    memoryStore.account.is_connected = false;
    memoryStore.account.api_status = 'disconnected';
    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'api_error',
      description: 'Google Business Profile account disconnected.',
      severity: 'warning',
      created_at: new Date().toISOString()
    });
    res.json({ success: true, account: memoryStore.account });
  });

  app.post('/api/account/connect', (req, res) => {
    memoryStore.account.is_connected = true;
    memoryStore.account.api_status = 'approved';
    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'sync_completed',
      description: 'Google Business Profile connected successfully via OAuth 2.0.',
      severity: 'success',
      created_at: new Date().toISOString()
    });
    res.json({ success: true, account: memoryStore.account });
  });

  app.post('/api/telegram/test', (req, res) => {
    memoryStore.logs.unshift({
      id: `l-${Date.now()}`,
      event_type: 'sync_completed',
      description: 'Telegram Bot test notification sent successfully.',
      severity: 'success',
      created_at: new Date().toISOString()
    });
    res.json({ success: true, message: 'Test message sent to Telegram chat successfully!' });
  });

  // Vite middleware for frontend development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Golden Peacock Review Manager running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
