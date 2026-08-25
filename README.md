# For My Two Forever Sisters ❤️ — Lucky & Sonu
### A Cinematic, Interactive & Private Raksha Bandhan 2026 Web Experience

A luxury Next.js 14 web application designed as a personal, emotionally powerful Raksha Bandhan 2026 gift for two sisters: **Lucky** and **Sonu**. Each sister receives her own personalized, private, end-to-end gated experience with interactive storytelling, memories, digital Rakhi tying, handwritten letters, and final reveals.

---

## ✨ Features & User Experience

1. **Cinematic Prologue (`/`)**: Dark luxury aesthetic with floating golden particles, glowing golden thread drawing itself in real-time, sequenced emotional typography (*"Some bonds are given to us..."* &rarr; *"...and some become the most beautiful part of who we are."* &rarr; *"This one is ours."*), glowing Rakhi reveal, brother's message, and two personalized entry cards:
   - **Made for Lucky ❤️**
   - **Made for Sonu 💛**
2. **Private Sister Verification Portal (`/enter`)**: Sister picker or direct link (`/enter?for=lucky` / `/enter?for=sonu`), masked secret access key input, and bcrypt server-side authentication.
3. **Strict Cross-Sister Privacy Barrier**: Cryptographically signed, `httpOnly` session cookies ensuring **Lucky cannot view Sonu's content, and Sonu cannot view Lucky's content**.
4. **Two Distinct Emotional Themes & Personalities**:
   - **Lucky**: Deep burgundy & rose-gold palette, warm + emotional + nostalgic pacing, heartfelt letters.
   - **Sonu**: Champagne & warm gold palette, playful + bright + emotional pacing, witty inside jokes.
5. **Interactive Digital Rakhi**: Centered sacred thread with traveling light pulses, interactive haptic vibration, golden particle celebration, and blessing poem reveal.
6. **"Open When You Miss Me" Envelope**: 3D perspective wax-sealed letter that opens with an intimate personal note for each sister.
7. **Cinematic Memory Gallery**: Featured photograph showcase with smooth navigation, floating thumbnails, zoom lightbox, memory dates, locations, and captions.
8. **Ambient Soundtrack Controller**: Ambient background soundtrack controller with animated equalizer and Web Audio synthesis fallback.
9. **"One Last Thing..." Final Surprise**: Staged full-screen cinematic reveal ending in a celebratory golden confetti shower.

---

## 🔐 Sister Authentication & Privacy Architecture

The application implements a secure, server-side authentication architecture:
- Access keys are verified entirely on the server using one-way salted bcrypt comparison (salt rounds 10).
- Zero plaintext access keys are embedded or exposed in client-side bundles or public records.
- Cross-sister authorization guards redirect unauthorized attempts with an instant refusal barrier.

---

## 🖼️ Memory Gallery Real Photographs

Real high-resolution photographs are served directly from:
- `public/images/memories/` (e.g. `lucky-sea-orange.jpg`, `sonu-sea.jpg`, `sonu-maroon-gown.jpg`, `family-14-01-2023.png`, `lucky-pink-dress.png`, `sisters-raksha-bandhan.png`).

---

## 🔑 How to Set, Hash & Rotate Sister Access Codes

Access codes are plain strings you choose (e.g. `lucky-2024` or `sonu-star-99`). They are never stored in plaintext — they must be hashed with bcrypt before inserting into the database.

### Generate a new Bcrypt Hash
```bash
npm run hash-code "your-custom-secret-code"
```
**Example output**:
```text
====================================
Plaintext Code : your-custom-secret-code
Bcrypt Hash    : $2a$10$FUi.4LNxr2RLQYNmjn5Gqu16B7XKncz1Thjclls/2LMJvxeW5TmpK
====================================
```

### Update in Supabase
Run this query in your Supabase SQL Editor:
```sql
UPDATE sister_credentials 
SET access_code_hash = '$2a$10$FUi.4LNxr2RLQYNmjn5Gqu16B7XKncz1Thjclls/2LMJvxeW5TmpK', 
    updated_at = NOW() 
WHERE sister_id = (SELECT id FROM sister_profiles WHERE slug = 'lucky');
```

---

## 💌 How Each Sister Accesses Her Sanctuary

Send each sister her own personalized link:
- **Lucky**: `https://your-domain.com/enter?for=lucky`
- **Sonu**: `https://your-domain.com/enter?for=sonu`

When she clicks her link, her profile is automatically selected. She enters her secret access code and steps directly into her private sanctuary.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Run production build
npm run build
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
