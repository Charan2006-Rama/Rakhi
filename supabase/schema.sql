-- ============================================================
-- FOR MY TWO FOREVER SISTERS ❤️ - DATABASE SCHEMA & RLS
-- ============================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. SISTER PROFILES (Public Metadata / Base Entity)
CREATE TABLE IF NOT EXISTS sister_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    nickname TEXT,
    theme_tone TEXT NOT NULL DEFAULT 'elegant', -- 'elegant' (Sister 1) or 'playful' (Sister 2)
    accent_color TEXT NOT NULL DEFAULT '#D4436A',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. SISTER CREDENTIALS (Strictly Server-Side, NEVER Client-Selectable)
CREATE TABLE IF NOT EXISTS sister_credentials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    access_code_hash TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_sister_credential UNIQUE (sister_id)
);

-- 4. PERSONALIZED MESSAGES (Scene-by-Scene Heartfelt Notes)
-- scene_key can be: 'beginning', 'emotional_peak', 'envelope', 'final_surprise', 'rakhi_message'
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    scene_key TEXT NOT NULL,
    title TEXT,
    content TEXT NOT NULL,
    subtext TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_sister_scene UNIQUE (sister_id, scene_key)
);

-- 5. MEMORIES (Photo Gallery & Timeless Moments)
CREATE TABLE IF NOT EXISTS memories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    caption TEXT NOT NULL,
    memory_date TEXT,
    location TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. APPRECIATION CARDS (Things I Never Say Enough)
CREATE TABLE IF NOT EXISTS appreciation_cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    text TEXT NOT NULL,
    icon TEXT DEFAULT 'heart',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. CHAOS ITEMS (Our Inside Jokes & Playful Disasters)
CREATE TABLE IF NOT EXISTS chaos_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    headline TEXT NOT NULL,
    text TEXT NOT NULL,
    badge TEXT DEFAULT 'Crime in Common',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. ACTIVE SESSIONS TABLE (For Signed Supabase Session Linking)
CREATE TABLE IF NOT EXISTS sister_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sister_id UUID NOT NULL REFERENCES sister_profiles(id) ON DELETE CASCADE,
    session_token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================

-- Enable RLS on ALL tables holding personal or credential data
ALTER TABLE sister_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sister_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE appreciation_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE chaos_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE sister_sessions ENABLE ROW LEVEL SECURITY;

-- Deny all public access by default (explicit policies define all permissions)

-- 1. SISTER CREDENTIALS:
-- Absolutely NO SELECT for client/anon/authenticated roles.
-- Only the SUPABASE SERVICE ROLE (Server-side API routes) can query this table.
DROP POLICY IF EXISTS "Deny all client access to credentials" ON sister_credentials;
CREATE POLICY "Deny all client access to credentials"
    ON sister_credentials
    FOR ALL
    TO anon, authenticated
    USING (false);

-- 2. SISTER PROFILES:
-- Public can read basic profile slugs & display names for the selection screen,
-- but personal details/messages remain gated.
DROP POLICY IF EXISTS "Public can view profile headers" ON sister_profiles;
CREATE POLICY "Public can view profile headers"
    ON sister_profiles
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- 3. HELPER FUNCTION TO GET CURRENT SISTER ID FROM APP SESSION HEADER / JWT
CREATE OR REPLACE FUNCTION get_current_sister_id()
RETURNS UUID AS $$
BEGIN
    -- Reads custom claim injected by JWT or set in request headers via custom auth
    RETURN NULLIF(current_setting('request.jwt.claims', true)::json->>'sister_id', '')::UUID;
EXCEPTION
    WHEN OTHERS THEN
        RETURN NULL;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- 4. MESSAGES POLICY (Scoped strictly to authenticated sister)
DROP POLICY IF EXISTS "Sister can only view her own messages" ON messages;
CREATE POLICY "Sister can only view her own messages"
    ON messages
    FOR SELECT
    TO authenticated
    USING (sister_id = get_current_sister_id());

-- 5. MEMORIES POLICY (Scoped strictly to authenticated sister)
DROP POLICY IF EXISTS "Sister can only view her own memories" ON memories;
CREATE POLICY "Sister can only view her own memories"
    ON memories
    FOR SELECT
    TO authenticated
    USING (sister_id = get_current_sister_id());

-- 6. APPRECIATION CARDS POLICY (Scoped strictly to authenticated sister)
DROP POLICY IF EXISTS "Sister can only view her own appreciation cards" ON appreciation_cards;
CREATE POLICY "Sister can only view her own appreciation cards"
    ON appreciation_cards
    FOR SELECT
    TO authenticated
    USING (sister_id = get_current_sister_id());

-- 7. CHAOS ITEMS POLICY (Scoped strictly to authenticated sister)
DROP POLICY IF EXISTS "Sister can only view her own chaos items" ON chaos_items;
CREATE POLICY "Sister can only view her own chaos items"
    ON chaos_items
    FOR SELECT
    TO authenticated
    USING (sister_id = get_current_sister_id());

-- 8. SISTER SESSIONS:
-- Server role manages sessions; authenticated sister can verify her own active session
DROP POLICY IF EXISTS "Sister can view her own active session" ON sister_sessions;
CREATE POLICY "Sister can view her own active session"
    ON sister_sessions
    FOR SELECT
    TO authenticated
    USING (sister_id = get_current_sister_id());
