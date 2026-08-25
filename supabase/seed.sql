-- ============================================================
-- SEED DATA FOR "FOR MY TWO FOREVER SISTERS ❤️" - LUCKY & SONU
-- ============================================================

-- Clean existing data
TRUNCATE sister_sessions, chaos_items, appreciation_cards, memories, messages, sister_credentials, sister_profiles CASCADE;

-- 1. INSERT SISTER PROFILES
-- Sister 1: Lucky (Slug: lucky) - Emotional, graceful, reflective
INSERT INTO sister_profiles (id, slug, display_name, nickname, theme_tone, accent_color)
VALUES (
    '11111111-1111-1111-1111-111111111111',
    'lucky',
    'Lucky',
    'Lucky Didi',
    'elegant',
    '#D4436A'
);

-- Sister 2: Sonu (Slug: sonu) - Playful, radiant, full of laughter
INSERT INTO sister_profiles (id, slug, display_name, nickname, theme_tone, accent_color)
VALUES (
    '22222222-2222-2222-2222-222222222222',
    'sonu',
    'Sonu',
    'Sonu / Sunshine',
    'playful',
    '#F5C518'
);

-- 2. INSERT SISTER CREDENTIALS (Hashed with bcrypt salt 10)
-- Lucky Code: "nenu-cheppanu" -> Bcrypt Hash
-- Sonu Code: "naaku-teliyadu" -> Bcrypt Hash
INSERT INTO sister_credentials (sister_id, access_code_hash)
VALUES 
(
    '11111111-1111-1111-1111-111111111111',
    '$2a$10$K1TmP.tmi9Yp8521v62bhuQ0VPofZkcGI6ahZfpvkCzoDXiznsenW' -- hash for 'nenu-cheppanu'
),
(
    '22222222-2222-2222-2222-222222222222',
    '$2a$10$FowDj4W8xiH1brtI8ZQQfOACmteh9yTlWOSJgobgPdwB6liMHbU2O' -- hash for 'naaku-teliyadu'
);

-- 3. INSERT PERSONALIZED MESSAGES
-- LUCKY
INSERT INTO messages (sister_id, scene_key, title, content, subtext)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'beginning',
    'The Beginning',
    'If I could put every memory we''ve shared into one place, it still wouldn''t be enough to explain what you mean to me.\n\nBut I wanted to try.',
    'You matter to me more than I probably say.'
),
(
    '11111111-1111-1111-1111-111111111111',
    'emotional_peak',
    'What You Mean To Me',
    'Life will change.\nWe''ll grow older.\nWe''ll get busy.\nWe''ll have our own lives, our own worries, and our own journeys.\n\nBut you''ll always be my sister.\nAnd I''ll always be your brother.\n\nThat part doesn''t change.',
    'Forever and always.'
),
(
    '11111111-1111-1111-1111-111111111111',
    'envelope',
    'Open When You Miss Me',
    'Whenever life feels heavy, I hope you remember that somewhere in this world, your brother is always cheering for you.',
    'Always by your side ❤️'
),
(
    '11111111-1111-1111-1111-111111111111',
    'rakhi_message',
    'A Sacred Promise',
    'This Rakhi may live on a screen...\n...but everything behind it is real.\n\nThe memories. The laughter. The arguments. The love. All of it.',
    'Happy Raksha Bandhan 2026, Lucky ❤️'
),
(
    '11111111-1111-1111-1111-111111111111',
    'final_surprise',
    'One Last Thing...',
    'No matter how old we get...\nNo matter how far life takes us...\nNo matter how much changes...\n\nYou''ll always have me.',
    'Happy Raksha Bandhan 2026, Lucky ❤️\nAlways your brother.'
);

-- SONU
INSERT INTO messages (sister_id, scene_key, title, content, subtext)
VALUES
(
    '22222222-2222-2222-2222-222222222222',
    'beginning',
    'The Beginning',
    'Some people make life quieter.\nSome make it louder.\nAnd then there are people who somehow make it feel more like home.\n\nThat’s you.',
    'You matter to me more than I probably say.'
),
(
    '22222222-2222-2222-2222-222222222222',
    'emotional_peak',
    'What You Mean To Me',
    'Life will change.\nWe''ll grow older.\nWe''ll get busy.\nWe''ll have our own lives, our own worries, and our own journeys.\n\nBut you''ll always be my sister.\nAnd I''ll always be your brother.\n\nThat part doesn''t change.',
    'Always your biggest supporter.'
),
(
    '22222222-2222-2222-2222-222222222222',
    'envelope',
    'Open When You Miss Me',
    'Whenever you feel like you have to handle everything alone, remember that you don’t.',
    'Your 24/7 lifeline ❤️'
),
(
    '22222222-2222-2222-2222-222222222222',
    'rakhi_message',
    'The Golden Bond',
    'This Rakhi may live on a screen...\n...but everything behind it is real.\n\nThe memories. The laughter. The arguments. The love. All of it.',
    'Happy Raksha Bandhan 2026, Sonu 💛'
),
(
    '22222222-2222-2222-2222-222222222222',
    'final_surprise',
    'One Last Thing...',
    'No matter how old we get...\nNo matter how far life takes us...\nNo matter how much changes...\n\nYou''ll always have me.',
    'Happy Raksha Bandhan 2026, Sonu 💛\nAlways your brother.'
);

-- 4. INSERT MEMORIES
-- LUCKY
INSERT INTO memories (sister_id, image_url, caption, memory_date, location, sort_order)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    'Some moments are ordinary when they happen. Years later, they become the ones we miss.',
    'October 2021',
    'Sunset Point',
    1
),
(
    '11111111-1111-1111-1111-111111111111',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    'A day of genuine celebration — watching you achieve everything you worked tirelessly for.',
    'June 2022',
    'Milestone Day',
    2
),
(
    '11111111-1111-1111-1111-111111111111',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    'Tea in hand, laughing over childhood stories that only the two of us understand.',
    'Festive Season',
    'Home',
    3
),
(
    '11111111-1111-1111-1111-111111111111',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    'Effortless grace and quiet strength — the person who always anchors this family.',
    'April 2024',
    'Quiet Moments',
    4
);

-- SONU
INSERT INTO memories (sister_id, image_url, caption, memory_date, location, sort_order)
VALUES
(
    '22222222-2222-2222-2222-222222222222',
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    'Some moments are ordinary when they happen. Years later, they become the ones we miss.',
    'March 2022',
    'Road Trip Stories',
    1
),
(
    '22222222-2222-2222-2222-222222222222',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80',
    'The spontaneous kitchen experiments that turned into hilarious disasters.',
    'July 2023',
    'The Kitchen Chronicles',
    2
),
(
    '22222222-2222-2222-2222-222222222222',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
    'Golden hour smiles and uncontrollable laughter that could light up any room.',
    'November 2023',
    'Rooftop Sunsets',
    3
),
(
    '22222222-2222-2222-2222-222222222222',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80',
    'Still one of my happiest memories — spontaneous late-night adventures.',
    'May 2024',
    'City Lights',
    4
);

-- 5. INSERT APPRECIATION CARDS
-- LUCKY
INSERT INTO appreciation_cards (sister_id, title, text, icon, sort_order)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'I notice the little things.',
    'I don''t always say it, but I notice when you care, when you quietly make life easier, and how you hold everything together.',
    'heart',
    1
),
(
    '11111111-1111-1111-1111-111111111111',
    'When you show up.',
    'In every situation, you are the person who shows up with patience and unwavering support.',
    'shield',
    2
),
(
    '11111111-1111-1111-1111-111111111111',
    'It never goes unnoticed.',
    'And I hope you know that your love, strength, and presence in my life are deeply treasured.',
    'sparkles',
    3
);

-- SONU
INSERT INTO appreciation_cards (sister_id, title, text, icon, sort_order)
VALUES
(
    '22222222-2222-2222-2222-222222222222',
    'I notice the little things.',
    'I don''t always say it, but I notice how your genuine kindness and laughter brighten everyone around you.',
    'sun',
    1
),
(
    '22222222-2222-2222-2222-222222222222',
    'When you show up.',
    'Whenever I need a reminder to smile or someone fiercely in my corner, you are always there.',
    'flame',
    2
),
(
    '22222222-2222-2222-2222-222222222222',
    'It never goes unnoticed.',
    'Your warmth, your wit, and your infectious energy make this world a much better place.',
    'smile',
    3
);

-- 6. INSERT CHAOS ITEMS
-- LUCKY
INSERT INTO chaos_items (sister_id, headline, text, badge, sort_order)
VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Exhibit A',
    'We were definitely not behaving normally. Evidence has been permanently hidden from parents.',
    'Exhibit A',
    1
),
(
    '11111111-1111-1111-1111-111111111111',
    'Exhibit B',
    'Somehow this became a legendary family story that gets brought up at every single gathering.',
    'Exhibit B',
    2
),
(
    '11111111-1111-1111-1111-111111111111',
    'Exhibit C',
    'We still haven''t learned our lesson, and honestly, we probably never will.',
    'Exhibit C',
    3
);

-- SONU
INSERT INTO chaos_items (sister_id, headline, text, badge, sort_order)
VALUES
(
    '22222222-2222-2222-2222-222222222222',
    'Exhibit A',
    'We were definitely not behaving normally. 100% unhinged and 100% hilarious.',
    'Exhibit A',
    1
),
(
    '22222222-2222-2222-2222-222222222222',
    'Exhibit B',
    'Somehow this became a family story that we both swear we remember differently.',
    'Exhibit B',
    2
),
(
    '22222222-2222-2222-2222-222222222222',
    'Exhibit C',
    'The snack smuggling alliance that will take its secrets with us to the grave.',
    'Exhibit C',
    3
);
