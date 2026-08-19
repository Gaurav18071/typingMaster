// Sprint 5 Live REST API Automated Verification Suite

const BASE_URL = 'http://localhost:8080'

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
  })

  let body = null
  try {
    body = await res.json()
  } catch {}

  return { status: res.status, body }
}

async function runSuite() {
  console.log('====================================================')
  console.log('  FLAPBOARD SPRINT 5 — LIVE API VERIFICATION SUITE  ')
  console.log('====================================================\n')

  const results = []

  function record(name, expected, actual, passCondition = true) {
    const passed = expected === actual && passCondition
    const status = passed ? 'PASS' : 'FAIL'
    console.log(`[${status}] ${name} -> Expected ${expected}, got ${actual}`)
    results.push({ test: name, expected, actual, status })
    return passed
  }

  const timestamp = Date.now()
  const userAEmail = `alice_${timestamp}@flapboard.dev`
  const userBEmail = `bob_${timestamp}@flapboard.dev`

  // 1. Register User A
  const res1 = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: 'Alice Typist', email: userAEmail, password: 'SecurePassword123!' }),
  })
  record('1. Register User A', 201, res1.status, !!res1.body?.token)
  const tokenA = res1.body?.token

  // 2. Duplicate Registration
  const res2 = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: 'Alice Clone', email: userAEmail, password: 'AnotherPassword123!' }),
  })
  record('2. Duplicate Email Registration', 409, res2.status, res2.body?.error === 'Email Conflict')

  // 3. Invalid Registration
  const res3 = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: '', email: 'not-an-email', password: '123' }),
  })
  record('3. Invalid Registration Payload', 400, res3.status, res3.body?.status === 400)

  // 4. Valid Login
  const res4 = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: userAEmail, password: 'SecurePassword123!' }),
  })
  record('4. Login User A', 200, res4.status, !!res4.body?.token)

  // 5. Invalid Login
  const res5 = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: userAEmail, password: 'WrongPassword999!' }),
  })
  record('5. Invalid Login Credentials', 401, res5.status, res5.body?.status === 401)

  // 6. Get Current User Profile (Authenticated)
  const res6 = await request('/api/auth/me', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record('6. Get Current User Profile', 200, res6.status, res6.body?.email === userAEmail)

  // 7. Create Typing Session for User A
  const sessionPayload = {
    mode: 'time_30',
    durationSeconds: 30.0,
    wpm: 92,
    rawWpm: 98,
    accuracy: 97.8,
    cpm: 460,
    totalCharacters: 230,
    correctCharacters: 225,
    incorrectCharacters: 5,
    correctedErrors: 3,
    uncorrectedErrors: 2,
    backspaceCount: 4,
    completedAt: new Date().toISOString(),
  }
  const res7 = await request('/api/typing/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify(sessionPayload),
  })
  record('7. Create Typing Session User A', 201, res7.status, res7.body?.wpm === 92)
  const sessionAId = res7.body?.id

  // 8. Get User A's Typing Sessions
  const res8 = await request('/api/typing/sessions', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record('8. Get User A Typing Sessions', 200, res8.status, Array.isArray(res8.body) && res8.body.length > 0)

  // 9. Register User B
  const res9 = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: 'Bob Typist', email: userBEmail, password: 'BobPassword123!' }),
  })
  record('9. Register User B', 201, res9.status, !!res9.body?.token)
  const tokenB = res9.body?.token

  // 10. User B attempts to access User A's session (CRITICAL AUTHORIZATION TEST)
  const res10 = await request(`/api/typing/sessions/${sessionAId}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenB}` },
  })
  record('10. User B -> Access User A Session (Security Check)', 403, res10.status, res10.body?.status === 403)

  // 11. Request Without Token
  const res11 = await request('/api/typing/sessions', {
    method: 'GET',
  })
  record('11. Unauthorized Request Without Token', 401, res11.status, res11.body?.status === 401)

  // 12. Get User A Progress Summary
  const res12 = await request('/api/users/me/progress', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '12. Get User A Progress Metrics',
    200,
    res12.status,
    res12.body?.bestWpm === 92 && res12.body?.totalTests >= 1
  )

  console.log('\n====================================================')
  console.log('                 SUMMARY OF RESULTS                 ')
  console.log('====================================================')
  console.table(results)

  const allPassed = results.every((r) => r.status === 'PASS')
  if (allPassed) {
    console.log('\n🎉 ALL 12 REST API & AUTHORIZATION TESTS PASSED!\n')
    process.exit(0)
  } else {
    console.error('\n❌ SOME TESTS FAILED.\n')
    process.exit(1)
  }
}

runSuite().catch((err) => {
  console.error('Test suite runner crashed:', err)
  process.exit(1)
})
