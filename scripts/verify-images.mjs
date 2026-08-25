async function verifyAllImages() {
  console.log('🔍 Running Deep Image Asset & Quality Verification for Lucky & Sonu Sanctuaries...\n');
  const baseUrl = 'http://localhost:3000';
  let passed = 0;
  let total = 0;

  function assert(condition, testName) {
    total++;
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName}`);
    }
  }

  // Warmup landing page
  await fetch(`${baseUrl}/`).catch(() => {});

  // 1. Authenticate Lucky
  const luckyAuth = await fetch(`${baseUrl}/api/auth/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `img-test-${Date.now()}` },
    body: JSON.stringify({ slug: 'lucky', accessCode: 'nenu-cheppanu' }),
  });
  const luckyCookie = luckyAuth.headers.get('set-cookie')?.split(';')[0] || '';
  assert(luckyAuth.status === 200 && luckyCookie.length > 0, 'Lucky authenticated successfully');

  // 2. Fetch Lucky HTML & extract image sources
  const luckyPage = await fetch(`${baseUrl}/sister/lucky`, { headers: { Cookie: luckyCookie } });
  const luckyHtml = await luckyPage.text();
  assert(luckyPage.status === 200, 'Lucky sanctuary page loaded (200 OK)');

  // 3. Authenticate Sonu
  const sonuAuth = await fetch(`${baseUrl}/api/auth/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `img-test-${Date.now()}` },
    body: JSON.stringify({ slug: 'sonu', accessCode: 'naaku-teliyadu' }),
  });
  const sonuCookie = sonuAuth.headers.get('set-cookie')?.split(';')[0] || '';
  assert(sonuAuth.status === 200 && sonuCookie.length > 0, 'Sonu authenticated successfully');

  // 4. Fetch Sonu HTML
  const sonuPage = await fetch(`${baseUrl}/sister/sonu`, { headers: { Cookie: sonuCookie } });
  const sonuHtml = await sonuPage.text();
  assert(sonuPage.status === 200, 'Sonu sanctuary page loaded (200 OK)');

  // 5. Test specific image files directly served from /public
  const imagesToCheck = [
    {
      path: '/images/memories/lucky-sea-orange.jpg',
      label: "Lucky's Orange Dress Sea Photo (PHOTO #01)",
      minSize: 50000, // > 50 KB
    },
    {
      path: '/images/memories/sonu-sea.jpg',
      label: "Sonu's Sea Photograph (PHOTO #01)",
      minSize: 50000, // > 50 KB
    },
    {
      path: '/images/memories/family-14-01-2023.png',
      label: 'Real Family Photograph (PHOTO #02)',
      minSize: 1000000, // > 1 MB
    },
    {
      path: '/images/memories/lucky-pink-dress.png',
      label: "Lucky's Pink Dress Portrait (PHOTO #03)",
      minSize: 1000000, // > 1 MB
    },
    {
      path: '/images/memories/sonu-maroon-gown.jpg',
      label: "Sonu's Maroon Gown Portrait (PHOTO #03)",
      minSize: 100000, // > 100 KB
    },
    {
      path: '/images/memories/sisters-raksha-bandhan.png',
      label: 'Real Sisters Photograph (PHOTO #04)',
      minSize: 1000000, // > 1 MB
    },
  ];

  for (const img of imagesToCheck) {
    try {
      const res = await fetch(`${baseUrl}${img.path}`);
      const buf = await res.arrayBuffer();
      const contentType = res.headers.get('content-type') || '';
      assert(res.status === 200, `Image ${img.path} returns HTTP 200 (${img.label})`);
      assert(contentType.startsWith('image/'), `Image ${img.path} has valid Content-Type: ${contentType}`);
      assert(buf.byteLength >= img.minSize, `Image ${img.path} has full high-res data (${(buf.byteLength / 1024).toFixed(1)} KB >= ${(img.minSize / 1024).toFixed(1)} KB)`);
    } catch (err) {
      assert(false, `Image fetch error for ${img.path}: ${err.message}`);
    }
  }

  // 6. Verify Lucky page contains all 4 expected memory paths
  assert(luckyHtml.includes('lucky-sea-orange.jpg'), "Lucky's page includes lucky-sea-orange.jpg");
  assert(luckyHtml.includes('family-14-01-2023.png'), "Lucky's page includes family-14-01-2023.png");
  assert(luckyHtml.includes('lucky-pink-dress.png'), "Lucky's page includes lucky-pink-dress.png");
  assert(luckyHtml.includes('sisters-raksha-bandhan.png'), "Lucky's page includes sisters-raksha-bandhan.png");
  assert(!luckyHtml.includes('sonu-sea.jpg'), "Lucky's page does NOT include Sonu's sea photo");
  assert(!luckyHtml.includes('sonu-maroon-gown.jpg'), "Lucky's page does NOT include Sonu's maroon gown photo");

  // 7. Verify Sonu page contains all 4 expected memory paths (and NOT Lucky's sea photo)
  assert(sonuHtml.includes('sonu-sea.jpg'), "Sonu's page includes sonu-sea.jpg");
  assert(sonuHtml.includes('family-14-01-2023.png'), "Sonu's page includes family-14-01-2023.png");
  assert(sonuHtml.includes('sonu-maroon-gown.jpg'), "Sonu's page includes sonu-maroon-gown.jpg");
  assert(sonuHtml.includes('sisters-raksha-bandhan.png'), "Sonu's page includes sisters-raksha-bandhan.png");
  assert(!sonuHtml.includes('lucky-sea-orange.jpg'), "Sonu's page does NOT include Lucky's sea photo");
  assert(!sonuHtml.includes('lucky-pink-dress.png'), "Sonu's page does NOT include Lucky's pink dress photo");

  console.log(`\n========================================`);
  console.log(`📊 Image Verification Results: ${passed}/${total} Passed (${Math.round((passed / total) * 100)}%)`);
  console.log(`========================================\n`);

  if (passed === total) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

verifyAllImages();
