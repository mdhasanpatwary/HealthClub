-- Create members table
CREATE TABLE IF NOT EXISTS members (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    email TEXT UNIQUE,
    password TEXT NOT NULL,
    tier TEXT NOT NULL CHECK (tier IN ('founding', 'premium')),
    status TEXT NOT NULL CHECK (status IN ('active', 'inactive', 'pending_payment')),
    joined_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    qr_code_url TEXT,
    total_saved INTEGER NOT NULL DEFAULT 0,
    address TEXT,
    birth_date DATE,
    profession TEXT,
    profile_picture_url TEXT,
    email_verified BOOLEAN DEFAULT FALSE NOT NULL,
    verification_code TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create partners table
CREATE TABLE IF NOT EXISTS partners (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('hospital', 'diagnostic', 'pharmacy')),
    address TEXT NOT NULL,
    discount TEXT NOT NULL,
    phone TEXT NOT NULL,
    logo_text TEXT NOT NULL,
    map_link TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    member_id TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    member_name TEXT NOT NULL,
    partner_id TEXT NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
    partner_name TEXT NOT NULL,
    amount INTEGER NOT NULL,
    saved INTEGER NOT NULL,
    date TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create partner requests table
CREATE TABLE IF NOT EXISTS partner_requests (
    id TEXT PRIMARY KEY,
    org_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('hospital', 'diagnostic', 'pharmacy')),
    address TEXT NOT NULL,
    discount TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Indexing for performance
CREATE INDEX IF NOT EXISTS idx_members_phone ON members(phone);
CREATE INDEX IF NOT EXISTS idx_members_email ON members(email);
CREATE INDEX IF NOT EXISTS idx_transactions_member_id ON transactions(member_id);
CREATE INDEX IF NOT EXISTS idx_transactions_partner_id ON transactions(partner_id);

-- Insert Seed Data (Partners)
INSERT INTO partners (id, name, category, address, discount, phone, logo_text)
VALUES 
('p_55db306d-13e5-42b6-a4fa-8c0d7e3c6a92', 'লাইফ কেয়ার ডায়াগনস্টিক সেন্টার', 'diagnostic', 'কেন্দ্রীয় বোরো জামে মসজিদের পূর্ব পাশে, গ্র্যান্ড ট্রাঙ্ক রোড-ফেনী।', '১০-৩০% মেম্বার ছাড়', '+8801882462650', 'লাইফ কেয়ার'),
('p_d6c41b8a-e9fa-47cb-bfa2-0d1279efb925', 'প্যাসিফিক হেলথ কেয়ার সেন্টার', 'diagnostic', 'জিরো পয়েন্ট, শহীদ শহীদুল্লাহ কায়সার সড়ক, ফেনী', '১০-৩০% মেম্বার ছাড়', '01819385522', 'প্যাসিফিক'),
('p_c361405e-fbb8-4fcb-8761-a5d625902047', 'আল-আকসা হাসপাতাল লিঃ ফেনী', 'hospital', 'খাজুরিয়া কোট বিল্ডিং, ট্রাঙ্ক রোড, ফেনী সদর', '১০-৩০% মেম্বার ছাড়', '01819098765', 'আল-আকসা'),
('p_6fbae352-2681-4737-a295-5f6d794a341e', 'ইম্পেরিয়াল নিউরোকেয়ার অ্যান্ড ডায়াগনস্টিক সেন্টার', 'diagnostic', 'ফেনী কেন্দ্রীয় বোরো জামে মসজিদ মার্কেট ২য় তলা, ট্রাঙ্ক রোড-ফেনী।', '১০-৩০% মেম্বার ছাড়', '+8801888750099', 'ইম্পেরিয়াল'),
('p_fb320c15-4ba8-4c28-9844-3ca97ae2d80d', 'ফেনি ম্যাক্স ডায়াগনস্টিক সেন্টার', 'diagnostic', 'গ্র্যান্ড ট্রাঙ্ক রোড, বড় জামে মসজিদের বিপরীতে, ফেনী সদর', '১০-৩০% মেম্বার ছাড়', '+8801886612233', 'ফেনি ম্যাক্স')
ON CONFLICT (id) DO NOTHING;

-- Insert Seed Data (Members)
-- Passwords are hashed representation of "123456" for demo members
INSERT INTO members (id, name, phone, email, password, tier, status, joined_date, expiry_date, total_saved, email_verified)
VALUES
('HC-1001', 'মোঃ আব্দুর রহমান', '01711112222', 'arahman@gmail.com', 'salt:hash1', 'founding', 'active', '2026-01-10', '2027-01-10', 2000, true),
('HC-1002', 'নুসরাত জাহান', '01811112222', 'nusrat@gmail.com', 'salt:hash2', 'premium', 'active', '2026-03-15', '2027-03-15', 300, true)
ON CONFLICT (id) DO NOTHING;

-- Insert Seed Data (Transactions)
INSERT INTO transactions (id, member_id, member_name, partner_id, partner_name, amount, saved, date)
VALUES
('tx1', 'HC-1001', 'মোঃ আব্দুর রহমান', 'p_55db306d-13e5-42b6-a4fa-8c0d7e3c6a92', 'লাইফ কেয়ার ডায়াগনস্টিক সেন্টার', 5000, 500, '2026-06-12 10:30:00+06'),
('tx2', 'HC-1002', 'নুসরাত জাহান', 'p_d6c41b8a-e9fa-47cb-bfa2-0d1279efb925', 'প্যাসিফিক হেলথ কেয়ার সেন্টার', 3000, 300, '2026-07-02 13:20:00+06'),
('tx3', 'HC-1001', 'মোঃ আব্দুর রহমান', 'p_c361405e-fbb8-4fcb-8761-a5d625902047', 'আল-আকসা হাসপাতাল লিঃ ফেনী', 15000, 1500, '2026-07-10 11:45:00+06')
ON CONFLICT (id) DO NOTHING;

-- Create contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Allow public read access to partners directory
CREATE POLICY "Public partners directory is readable by everyone" 
ON partners FOR SELECT USING (true);

-- RLS Policies: Allow public creation of partner requests and contact messages
CREATE POLICY "Anyone can submit partner requests" 
ON partner_requests FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can send contact messages" 
ON contact_messages FOR INSERT WITH CHECK (true);

-- ==============================================================================
-- Row Level Security (RLS) Policies for Members Table
-- ==============================================================================
-- 1. Explicitly revoke all privileges from unauthenticated 'anon' role to prevent
--    credential or personal data leakage over REST API or Realtime WebSockets.
REVOKE ALL ON members FROM anon;
GRANT SELECT, UPDATE ON members TO authenticated;

-- 2. Authenticated members can only read their own profile.
--    Wrap auth.uid() in (SELECT auth.uid()) to optimize query cache performance.
CREATE POLICY "Members can view their own profile" 
ON members FOR SELECT 
TO authenticated 
USING ((SELECT auth.uid())::text = id);

-- 3. Authenticated members can only update their own profile.
CREATE POLICY "Members can update their own profile" 
ON members FOR UPDATE 
TO authenticated 
USING ((SELECT auth.uid())::text = id)
WITH CHECK ((SELECT auth.uid())::text = id);

-- 4. Admins can view all member profiles.
CREATE POLICY "Admins can view all member profiles" 
ON members FOR SELECT 
TO authenticated 
USING (
    (SELECT auth.jwt()->'app_metadata'->>'role') = 'admin' 
    OR (SELECT auth.jwt()->>'role') = 'admin'
);

-- ==============================================================================
-- Row Level Security (RLS) Policies for Transactions Table
-- ==============================================================================
-- 1. Explicitly revoke all privileges from unauthenticated 'anon' role to prevent
--    eavesdropping on medical & billing transactions over public WebSockets.
REVOKE ALL ON transactions FROM anon;
REVOKE INSERT, UPDATE, DELETE ON transactions FROM authenticated;
GRANT SELECT ON transactions TO authenticated;

-- 2. Authenticated members can only view their own transactions.
CREATE POLICY "Members can view their own transactions" 
ON transactions FOR SELECT 
TO authenticated 
USING ((SELECT auth.uid())::text = member_id);

-- 3. Authenticated partners can only view their own partner facility transactions.
CREATE POLICY "Partners can view their own transactions" 
ON transactions FOR SELECT 
TO authenticated 
USING (
    partner_id = (SELECT auth.jwt()->>'partner_id')
    OR partner_id = (SELECT auth.jwt()->'app_metadata'->>'partner_id')
    OR partner_id = (SELECT auth.uid())::text
);

-- 4. Admins can view all transactions across all partners.
CREATE POLICY "Admins can view all transactions" 
ON transactions FOR SELECT 
TO authenticated 
USING (
    (SELECT auth.jwt()->'app_metadata'->>'role') = 'admin' 
    OR (SELECT auth.jwt()->>'role') = 'admin'
);

-- Create member notifications table
CREATE TABLE IF NOT EXISTS member_notifications (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    member_id TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    title_bn TEXT NOT NULL,
    title_en TEXT NOT NULL,
    message_bn TEXT NOT NULL,
    message_en TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_member_notifications_member_id ON member_notifications(member_id);
CREATE INDEX IF NOT EXISTS idx_member_notifications_member_is_read ON member_notifications(member_id, is_read);
CREATE INDEX IF NOT EXISTS idx_member_notifications_created_at ON member_notifications(created_at DESC);

ALTER TABLE member_notifications ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- Row Level Security (RLS) Policies for Member Notifications Table
-- ==============================================================================
-- 1. Explicitly revoke all privileges from 'anon' role to stop unauthorized eavesdropping.
REVOKE ALL ON member_notifications FROM anon;
GRANT SELECT, UPDATE, DELETE ON member_notifications TO authenticated;

-- 2. Authenticated members can view their own notifications.
CREATE POLICY "Members can view their own notifications" 
ON member_notifications FOR SELECT 
TO authenticated 
USING ((SELECT auth.uid())::text = member_id);

-- 3. Authenticated members can update (mark as read) their own notifications.
CREATE POLICY "Members can update their own notifications" 
ON member_notifications FOR UPDATE 
TO authenticated 
USING ((SELECT auth.uid())::text = member_id)
WITH CHECK ((SELECT auth.uid())::text = member_id);

-- 4. Authenticated members can delete their own notifications.
CREATE POLICY "Members can delete their own notifications" 
ON member_notifications FOR DELETE 
TO authenticated 
USING ((SELECT auth.uid())::text = member_id);

-- 5. Admins can view notifications for auditing & support.
CREATE POLICY "Admins can view member notifications" 
ON member_notifications FOR SELECT 
TO authenticated 
USING (
    (SELECT auth.jwt()->'app_metadata'->>'role') = 'admin' 
    OR (SELECT auth.jwt()->>'role') = 'admin'
);

-- ==============================================================================
-- Replica Identity Configuration for Realtime Filters
-- ==============================================================================
-- Setting REPLICA IDENTITY FULL ensures PostgreSQL includes full old/new column
-- values in the write-ahead log (WAL). This is mandatory for Supabase Realtime to
-- correctly evaluate client column filters (e.g. `member_id=eq...`, `id=eq...`)
-- on UPDATE and DELETE events.
ALTER TABLE members REPLICA IDENTITY FULL;
ALTER TABLE transactions REPLICA IDENTITY FULL;
ALTER TABLE member_notifications REPLICA IDENTITY FULL;

-- ==============================================================================
-- Supabase Realtime Publication Security & Best Practices Guide
-- ==============================================================================
-- ARCHITECTURAL SECURITY DIRECTIVES:
--
-- 1. Publication Boundary Isolation:
--    Only publish tables that genuinely require live WebSocket/SSE streaming:
--    - member_notifications: live bell count & notifications for active members
--    - transactions: instant POS confirmation for partners & member receipts
--    - members: account status updates (deletion, suspension, deactivation)
--    NEVER publish tables containing raw unencrypted credentials, administrative
--    logs, or private contact submissions without strict tenant isolation.
--
-- 2. Mandatory Row Level Security (RLS) on Published Tables:
--    Supabase Realtime listens directly to PostgreSQL WAL replication. For each
--    connected client, Realtime evaluates the table's SELECT RLS policy. If RLS
--    is disabled or set to `USING (true)`, Realtime will broadcast EVERY row
--    change across all tenants to ANY connected WebSocket client holding the
--    public `anon` API key.
--
-- 3. Explicit Revocation of Public 'anon' Privileges:
--    Multi-tenant data tables must execute `REVOKE ALL ON <table> FROM anon`.
--    This prevents anonymous WebSocket connections from receiving any rows.
--
-- 4. Cached Identity Lookup Performance:
--    Always wrap `(SELECT auth.uid())` inside a subquery. Calling bare `auth.uid()`
--    causes PostgreSQL to re-execute the function on every evaluated row, leading
--    to severe N+1 CPU overhead on high-throughput transaction tables.
--
-- 5. Client-Side Filter Enforcing (Defense-in-Depth):
--    Client WebSocket subscriptions (`supabase.channel().on(...)`) must ALWAYS
--    supply tenant-scoped column filters (`member_id=eq.<id>` or `partner_id=eq.<id>`).
--    Client libraries must strictly refuse to create global, unfiltered
--    `postgres_changes` subscriptions over public `anon` connections.
-- ==============================================================================
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
        CREATE PUBLICATION supabase_realtime;
    END IF;
END $$;

ALTER PUBLICATION supabase_realtime SET TABLE member_notifications, transactions, members;


