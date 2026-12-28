-- Golden Peacock Review Manager Supabase Schema
-- Business Name: Golden Peacock Guest Inn, New Digha

-- 1. Profiles Table (Admin Users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'manager')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Google Business Accounts Table
CREATE TABLE IF NOT EXISTS public.google_business_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id TEXT UNIQUE NOT NULL,
    account_name TEXT NOT NULL,
    location_id TEXT UNIQUE NOT NULL,
    location_name TEXT NOT NULL,
    address TEXT DEFAULT 'New Digha, West Bengal, India',
    is_connected BOOLEAN DEFAULT true,
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Google OAuth Tokens Table (Securely stored)
CREATE TABLE IF NOT EXISTS public.google_oauth_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id TEXT REFERENCES public.google_business_accounts(account_id) ON DELETE CASCADE,
    access_token TEXT NOT NULL,
    refresh_token TEXT NOT NULL,
    token_type TEXT DEFAULT 'Bearer',
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Google Reviews Table
CREATE TABLE IF NOT EXISTS public.google_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    google_review_id TEXT UNIQUE NOT NULL,
    reviewer_name TEXT NOT NULL,
    reviewer_photo_url TEXT,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    review_date TIMESTAMP WITH TIME ZONE NOT NULL,
    reply_status TEXT DEFAULT 'pending' CHECK (reply_status IN ('pending', 'replied', 'failed', 'skipped')),
    generated_response TEXT,
    published_response TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    sentiment TEXT,
    language_detected TEXT DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Google Review Settings Table
CREATE TABLE IF NOT EXISTS public.google_review_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auto_sync_enabled BOOLEAN DEFAULT true,
    sync_interval_minutes INTEGER DEFAULT 60,
    auto_reply_enabled BOOLEAN DEFAULT false,
    auto_reply_min_rating INTEGER DEFAULT 4,
    default_language TEXT DEFAULT 'en' CHECK (default_language IN ('en', 'bn')),
    telegram_notifications_enabled BOOLEAN DEFAULT false,
    telegram_bot_token TEXT,
    telegram_chat_id TEXT,
    emergency_stop BOOLEAN DEFAULT false,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Review Templates Table
CREATE TABLE IF NOT EXISTS public.review_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    language TEXT DEFAULT 'en' CHECK (language IN ('en', 'bn')),
    template_text TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Review Logs Table (Activity Logs)
CREATE TABLE IF NOT EXISTS public.review_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type TEXT NOT NULL, -- 'review_detected', 'reply_generated', 'reply_published', 'api_error', 'sync_completed', 'setting_changed'
    description TEXT NOT NULL,
    metadata JSONB,
    severity TEXT DEFAULT 'info' CHECK (severity IN ('info', 'success', 'warning', 'error')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Review Notifications Table
CREATE TABLE IF NOT EXISTS public.review_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'review' CHECK (type IN ('review', 'reply_success', 'reply_failed', 'system')),
    is_read BOOLEAN DEFAULT false,
    related_review_id UUID REFERENCES public.google_reviews(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.google_business_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.google_oauth_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.google_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.google_review_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_notifications ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies for authenticated admins
CREATE POLICY "Allow authenticated admins full access on profiles" ON public.profiles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on google_business_accounts" ON public.google_business_accounts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on google_oauth_tokens" ON public.google_oauth_tokens FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on google_reviews" ON public.google_reviews FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on google_review_settings" ON public.google_review_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on review_templates" ON public.review_templates FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on review_logs" ON public.review_logs FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated admins full access on review_notifications" ON public.review_notifications FOR ALL USING (auth.role() = 'authenticated');

-- Insert default settings
INSERT INTO public.google_review_settings (auto_sync_enabled, sync_interval_minutes, auto_reply_enabled, auto_reply_min_rating, default_language, emergency_stop)
VALUES (true, 60, false, 4, 'en', false)
ON CONFLICT DO NOTHING;

-- Insert default review templates (English & Bengali)
INSERT INTO public.review_templates (rating, language, template_text) VALUES
(5, 'en', 'Dear {reviewer_name}, thank you so much for your wonderful 5-star review of Golden Peacock Guest Inn! We are thrilled you enjoyed your stay in New Digha. We look forward to welcoming you back soon! - Team Golden Peacock'),
(5, 'bn', 'প্রিয় {reviewer_name}, গোল্ডেন পিটক গেস্ট ইনে আপনার অসাধারণ ৫-স্টার রেভিউয়ের জন্য আপনাকে অনেক ধন্যবাদ! নিউ দিঘায় আপনার সময়টি আনন্দদায়ক হয়েছে জেনে আমরা আনন্দিত। শীঘ্রই আপনাকে আবার স্বাগত জানাতে উন্মুখ রয়েছি! - টিম গোল্ডেন পিটক'),
(4, 'en', 'Dear {reviewer_name}, thank you for the wonderful 4-star rating! We are glad you had a positive experience at Golden Peacock Guest Inn in New Digha. See you again on your next coastal getaway!'),
(4, 'bn', 'প্রিয় {reviewer_name}, চমৎকার ৪-স্টার রেটিং দেওয়ার জন্য ধন্যবাদ! নিউ দিঘায় গোল্ডেন পিটক গেস্ট ইনে আপনার অভিজ্ঞতা ভালো হয়েছে জেনে আমরা খুশি।'),
(3, 'en', 'Dear {reviewer_name}, thank you for staying at Golden Peacock Guest Inn and sharing your feedback. We appreciate your insights and will work to improve our services for your next visit.'),
(3, 'bn', 'প্রিয় {reviewer_name}, গোল্ডেন পিটক গেস্ট ইনে থাকার জন্য এবং আপনার মতামত জানানোর জন্য ধন্যবাদ। আমরা আপনার পরামর্শগুলো গুরুত্বের সাথে বিবেচনা করছি।'),
(2, 'en', 'Dear {reviewer_name}, please accept our sincere apologies for not meeting your expectations during your stay at Golden Peacock Guest Inn. We would love to speak with you to understand and resolve the issue.'),
(2, 'bn', 'প্রিয় {reviewer_name}, গোল্ডেন পিটক গেস্ট ইনে আপনার প্রত্যাশা পূরণ না হওয়ায় আমরা আন্তরিকভাবে দুঃখিত। বিষয়টি নিয়ে আমরা আপনার সাথে কথা বলতে চাই।'),
(1, 'en', 'Dear {reviewer_name}, we are deeply concerned to hear about your experience at Golden Peacock Guest Inn. Please contact our manager directly at info@hotelgoldenpeacock.in so we can investigate and make things right.'),
(1, 'bn', 'প্রিয় {reviewer_name}, গোল্ডেন পিটক গেস্ট ইনে আপনার অসন্তোষের বিষয়টি আমরা অত্যন্ত গুরুত্বের সাথে দেখছি। অনুগ্রহ করে আমাদের ম্যানেজারের সাথে যোগাযোগ করুন।')
ON CONFLICT DO NOTHING;
