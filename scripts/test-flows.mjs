async function runTests() {
  console.log('🧪 Starting Comprehensive Automated End-to-End & Security Flow Tests for Lucky & Sonu...\n');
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

  // 1. Landing Page Test
  try {
    const res = await fetch(`${baseUrl}/`);
    const text = await res.text();
    assert(res.status === 200, 'Landing page (/) loads with HTTP 200');
    assert(text.includes('Which One Is You'), 'Landing page contains playful title');
    assert(text.includes('Lucky') && text.includes('Sonu'), 'Landing page presents Lucky and Sonu colorful cards');
    assert(!text.includes('Lucky &amp; Sonu &bull; Raksha Bandhan') && !text.includes('Lucky & Sonu • Raksha Bandhan'), 'Top small header bar is completely removed from landing page');
    assert(!text.includes('Raksha Bandhan 2024') && !text.includes('Raksha Bandhan 2025'), 'Landing page contains NO old year references');
    assert(!text.includes('Choose Your Sanctuary') && !text.includes('Sister 01'), 'Old sanctuary text is completely removed');
    assert(!text.includes('nenu-cheppanu') && !text.includes('naaku-teliyadu'), 'Landing page contains NO credentials');
  } catch (err) {
    assert(false, `Landing page check failed: ${err.message}`);
  }

  // 2. Robots.txt Security / Privacy Test
  try {
    const res = await fetch(`${baseUrl}/robots.txt`);
    const text = await res.text();
    assert(res.status === 200, 'robots.txt returns HTTP 200');
    assert(text.includes('Disallow: /sister/') && text.includes('Disallow: /enter'), 'robots.txt blocks crawlers from indexing private sister pages');
  } catch (err) {
    assert(false, `robots.txt check failed: ${err.message}`);
  }

  // 3. Unauthorized access attempt without session
  try {
    const res = await fetch(`${baseUrl}/sister/lucky`, { redirect: 'manual' });
    assert(res.status === 307 || res.status === 302 || res.status === 303, 'Unauthenticated access to /sister/lucky is immediately redirected');
    const location = res.headers.get('location') || '';
    assert(location.includes('error=unauthorized'), 'Redirect includes error=unauthorized parameter');
  } catch (err) {
    assert(false, `Unauthenticated guard test failed: ${err.message}`);
  }

  // 4. Invalid access code submission
  try {
    const res = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `test-ip-${Date.now()}-${Math.random()}` },
      body: JSON.stringify({ slug: 'lucky', accessCode: 'wrong-code-xyz' }),
    });
    const data = await res.json();
    assert(res.status === 401, 'Invalid access code returns HTTP 401');
    assert(data.error === "That doesn't seem to be your secret key ❤️", 'Invalid access code returns secret error');
  } catch (err) {
    assert(false, `Invalid code test failed: ${err.message}`);
  }

  // 5. Cross-key rejection: Lucky using Sonu's key ("naaku-teliyadu")
  try {
    const res = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `test-ip-${Date.now()}-${Math.random()}` },
      body: JSON.stringify({ slug: 'lucky', accessCode: 'naaku-teliyadu' }),
    });
    assert(res.status === 401, "Lucky cannot log in using Sonu's key (naaku-teliyadu) -> 401 Rejected");
  } catch (err) {
    assert(false, `Cross-key test for Lucky failed: ${err.message}`);
  }

  // 6. Cross-key rejection: Sonu using Lucky's key ("nenu-cheppanu")
  try {
    const res = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `test-ip-${Date.now()}-${Math.random()}` },
      body: JSON.stringify({ slug: 'sonu', accessCode: 'nenu-cheppanu' }),
    });
    assert(res.status === 401, "Sonu cannot log in using Lucky's key (nenu-cheppanu) -> 401 Rejected");
  } catch (err) {
    assert(false, `Cross-key test for Sonu failed: ${err.message}`);
  }

  // 7. Valid access code for Lucky ("nenu-cheppanu")
  let luckyCookie = '';
  try {
    const res = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `test-ip-${Date.now()}-${Math.random()}` },
      body: JSON.stringify({ slug: 'lucky', accessCode: 'nenu-cheppanu' }),
    });
    const data = await res.json();
    assert(res.status === 200, 'Lucky login with nenu-cheppanu returns HTTP 200');
    assert(data.success === true && data.slug === 'lucky', 'Lucky verification returns success');
    luckyCookie = res.headers.get('set-cookie') || '';
    assert(luckyCookie.includes('rakhi_sister_session'), 'Signed session cookie is issued for Lucky');
  } catch (err) {
    assert(false, `Lucky verification failed: ${err.message}`);
  }

  // 8. Accessing Lucky's Sanctuary with Lucky's session
  try {
    const cookieVal = luckyCookie.split(';')[0];
    const res = await fetch(`${baseUrl}/sister/lucky`, {
      headers: { Cookie: cookieVal },
    });
    const text = await res.text();
    assert(res.status === 200, 'Lucky can access /sister/lucky');
    assert(text.includes('Lucky'), 'Lucky sanctuary renders Lucky profile');
    assert(text.includes('Okay... this picture actually turned out really nice'), 'Lucky sanctuary renders Photo #01 caption (Lucky by the sea)');
    assert(text.includes('One of those simple days'), 'Lucky sanctuary renders Photo #02 caption');
    assert(text.includes('14-01-2023'), 'Lucky sanctuary renders Photo #02 date (14-01-2023)');
    assert(text.includes('We looked normal here. Impressive'), 'Lucky sanctuary renders Photo #03 caption');
    assert(text.includes('Two sisters, one beautiful memory'), 'Lucky sanctuary renders Photo #04 caption');
    assert(text.includes('Raksha Bandhan 2026'), 'Lucky sanctuary renders Raksha Bandhan 2026');
    assert(text.includes('Chapter V') && text.includes('Real Talk'), 'Lucky sanctuary renders Chapter V Real Talk header');
    assert(text.includes('enough jokes for a minute'), 'Lucky sanctuary renders Real Talk opening line');
    assert(text.includes('reputation to maintain'), 'Lucky sanctuary renders brotherly reputation line');
    assert(text.includes('Rama Charan') && text.includes('Koushik'), 'Lucky sanctuary renders brothers signature (Rama Charan & Koushik)');
    assert(!text.includes('I&apos;m genuinely lucky to have you, Sonu') && !text.includes("I'm genuinely lucky to have you, Sonu"), "Lucky room does not contain Sonu's personalized line");
  } catch (err) {
    assert(false, `Lucky sanctuary access test failed: ${err.message}`);
  }

  // 9. SECURITY PROOF: Lucky attempting to access Sonu's Sanctuary (/sister/sonu)
  try {
    const cookieVal = luckyCookie.split(';')[0];
    const res = await fetch(`${baseUrl}/sister/sonu`, {
      headers: { Cookie: cookieVal },
      redirect: 'manual',
    });
    assert(res.status === 307 || res.status === 302 || res.status === 303, 'Cross-sister access is refused (Lucky cannot access Sonu)');
    const location = res.headers.get('location') || '';
    assert(location.includes('sonu') && location.includes('error=unauthorized'), 'Cross-sister attempt redirects with unauthorized refusal');
  } catch (err) {
    assert(false, `Cross-sister access test failed: ${err.message}`);
  }

  // 10. Valid access code for Sonu ("naaku-teliyadu")
  let sonuCookie = '';
  try {
    const res = await fetch(`${baseUrl}/api/auth/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `test-ip-${Date.now()}-${Math.random()}` },
      body: JSON.stringify({ slug: 'sonu', accessCode: 'naaku-teliyadu' }),
    });
    const data = await res.json();
    assert(res.status === 200, 'Sonu login with naaku-teliyadu returns HTTP 200');
    assert(data.success === true && data.slug === 'sonu', 'Sonu verification returns success');
    sonuCookie = res.headers.get('set-cookie') || '';
    assert(sonuCookie.includes('rakhi_sister_session'), 'Signed session cookie is issued for Sonu');
  } catch (err) {
    assert(false, `Sonu verification failed: ${err.message}`);
  }

  // 11. Accessing Sonu's Sanctuary with Sonu's session
  try {
    const cookieVal = sonuCookie.split(';')[0];
    const res = await fetch(`${baseUrl}/sister/sonu`, {
      headers: { Cookie: cookieVal },
    });
    const text = await res.text();
    assert(res.status === 200, 'Sonu can access /sister/sonu');
    assert(text.includes('Sonu'), 'Sonu sanctuary renders Sonu profile');
    assert(text.includes('Okay... this picture actually turned out really nice'), "Sonu sanctuary renders Photo #01 caption (Sonu's sea photo)");
    assert(text.includes('One photo, so many memories'), 'Sonu sanctuary renders Photo #02 caption');
    assert(text.includes('14-01-2023'), 'Sonu sanctuary renders Photo #02 date (14-01-2023)');
    assert(text.includes('We looked normal here. Impressive'), 'Sonu sanctuary renders Photo #03 caption');
    assert(text.includes('One of my favourite pictures of you both'), 'Sonu sanctuary renders Photo #04 caption');
    assert(text.includes('Raksha Bandhan 2026'), 'Sonu sanctuary renders Raksha Bandhan 2026');
    assert(text.includes('Chapter V') && text.includes('Real Talk'), 'Sonu sanctuary renders Chapter V Real Talk header');
    assert(text.includes('enough jokes for a minute'), 'Sonu sanctuary renders Real Talk opening line');
    assert(text.includes('reputation to maintain'), 'Sonu sanctuary renders brotherly reputation line');
    assert(text.includes('Rama Charan') && text.includes('Koushik'), 'Sonu sanctuary renders brothers signature (Rama Charan & Koushik)');
    assert(!text.includes('I&apos;m genuinely lucky to have you, Lucky') && !text.includes("I'm genuinely lucky to have you, Lucky"), "Sonu room does not contain Lucky's personalized line");
  } catch (err) {
    assert(false, `Sonu sanctuary access test failed: ${err.message}`);
  }

  // 12. SECURITY PROOF: Sonu attempting to access Lucky's Sanctuary (/sister/lucky)
  try {
    const cookieVal = sonuCookie.split(';')[0];
    const res = await fetch(`${baseUrl}/sister/lucky`, {
      headers: { Cookie: cookieVal },
      redirect: 'manual',
    });
    assert(res.status === 307 || res.status === 302 || res.status === 303, 'Cross-sister access is refused (Sonu cannot access Lucky)');
  } catch (err) {
    assert(false, `Cross-sister access test failed: ${err.message}`);
  }

  console.log(`\n========================================`);
  console.log(`📊 Test Results: ${passed}/${total} Passed (${Math.round((passed/total)*100)}%)`);
  console.log(`========================================\n`);

  if (passed === total) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runTests();
