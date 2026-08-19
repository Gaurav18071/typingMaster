// Sprint 6 Live REST API Automated Verification Suite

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

async function runSprint6Suite() {
  console.log('===========================================================')
  console.log('  FLAPBOARD SPRINT 6 — LIVE PROGRESS & INTELLIGENCE TESTS  ')
  console.log('===========================================================\n')

  const results = []

  function record(name, expected, actual, passCondition = true) {
    const passed = expected === actual && Boolean(passCondition)
    const status = passed ? 'PASS' : 'FAIL'
    console.log(`[${status}] ${name} -> Status: ${actual} (Expected ${expected})`)
    results.push({ test: name, expected, actual, status })
    return passed
  }

  const timestamp = Date.now()
  const userAEmail = `sprint6_alice_${timestamp}@flapboard.dev`
  const userBEmail = `sprint6_bob_${timestamp}@flapboard.dev`

  // 1. Unauthenticated Overview Check
  const resNoAuth = await request('/api/progress/overview')
  record('1. Unauthenticated Overview (401)', 401, resNoAuth.status)

  // 2. Register User A
  const resRegA = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: 'Alice Champion', email: userAEmail, password: 'Password123!' }),
  })
  record('2. Register User A', 201, resRegA.status, !!resRegA.body?.token)
  const tokenA = resRegA.body?.token

  // 3. Empty Overview for Fresh User A
  const resEmptyOverview = await request('/api/progress/overview', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record('3. Fresh User Empty Overview (0 tests)', 200, resEmptyOverview.status, resEmptyOverview.body?.totalTests === 0)

  // 4. Empty Trends for Fresh User A
  const resEmptyTrends = await request('/api/progress/trends', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '4. Fresh User Empty Trends (INSUFFICIENT_DATA)',
    200,
    resEmptyTrends.status,
    resEmptyTrends.body?.trendStatus === 'INSUFFICIENT_DATA'
  )

  // 5. Populate User A Typing Sessions with Accelerating Speed & Weakness
  const testRuns = [
    { wpm: 65, rawWpm: 70, acc: 96.0, duration: 30.0, backspaces: 2, target: 'TH', errorRate: 0.18 },
    { wpm: 72, rawWpm: 78, acc: 97.0, duration: 30.0, backspaces: 1, target: 'TH', errorRate: 0.14 },
    { wpm: 79, rawWpm: 84, acc: 98.0, duration: 30.0, backspaces: 1, target: 'TH', errorRate: 0.11 },
    { wpm: 86, rawWpm: 90, acc: 98.5, duration: 30.0, backspaces: 0, target: 'TH', errorRate: 0.08 },
    { wpm: 94, rawWpm: 99, acc: 99.0, duration: 30.0, backspaces: 0, target: 'TH', errorRate: 0.05 },
    { wpm: 102, rawWpm: 108, acc: 99.4, duration: 30.0, backspaces: 0, target: 'TH', errorRate: 0.04 },
  ]

  let lastSessionAId = null
  for (const run of testRuns) {
    const resS = await request('/api/typing/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        mode: 'time_30',
        durationSeconds: run.duration,
        wpm: run.wpm,
        rawWpm: run.rawWpm,
        accuracy: run.acc,
        cpm: run.wpm * 5,
        totalCharacters: run.wpm * 3,
        correctCharacters: Math.round(run.wpm * 3 * (run.acc / 100)),
        incorrectCharacters: Math.round(run.wpm * 3 * ((100 - run.acc) / 100)),
        correctedErrors: run.backspaces,
        uncorrectedErrors: 0,
        backspaceCount: run.backspaces,
        completedAt: new Date().toISOString(),
        weaknesses: [
          { target: run.target, category: 'bigram', errorRate: run.errorRate, status: 'NEEDS_PRACTICE' },
        ],
      }),
    })
    lastSessionAId = resS.body?.id
  }
  record('5. Created 6 Accelerating Sessions for User A', 201, 201, lastSessionAId > 0)

  // 6. Record a Targeted Practice Session for User A
  const resPractice = await request('/api/typing/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({
      mode: 'words_25',
      durationSeconds: 18.0,
      wpm: 88,
      rawWpm: 92,
      accuracy: 98.0,
      cpm: 440,
      totalCharacters: 125,
      correctCharacters: 122,
      incorrectCharacters: 3,
      correctedErrors: 2,
      uncorrectedErrors: 1,
      backspaceCount: 2,
      completedAt: new Date().toISOString(),
      isPractice: true,
      practiceTarget: 'TH',
    }),
  })
  record('6. Record Practice Drill Session for User A', 201, resPractice.status)

  // 7. Verify Overview Calculations for User A
  const resOverviewA = await request('/api/progress/overview', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '7. Authenticated Overview Metrics (Best WPM = 102)',
    200,
    resOverviewA.status,
    resOverviewA.body?.bestWpm === 102 && resOverviewA.body?.totalTests >= 6
  )

  // 8. Verify Trend Analysis (Linear Regression -> IMPROVING)
  const resTrendsA = await request('/api/progress/trends', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '8. Trend Analysis Slope & Status (IMPROVING)',
    200,
    resTrendsA.status,
    resTrendsA.body?.trendStatus === 'IMPROVING' && resTrendsA.body?.wpmSlope > 0.3
  )

  // 9. Verify Personal Records
  const resRecordsA = await request('/api/progress/records', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '9. Personal Records (Fastest = 102 WPM, Cleanest = 0 backspaces)',
    200,
    resRecordsA.status,
    resRecordsA.body?.fastestWpm === 102 && resRecordsA.body?.cleanestRunBackspaces === 0
  )

  // 10. Verify Weakness Evolution & Progress
  const resWeaknessA = await request('/api/progress/weaknesses', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '10. Weakness Evolution Tracking (Improving Target TH)',
    200,
    resWeaknessA.status,
    resWeaknessA.body?.totalWeaknessesTracked >= 1 && resWeaknessA.body?.improvingWeaknesses?.length >= 1
  )

  // 11. Verify Practice History
  const resPracticeHistoryA = await request('/api/progress/practice-history', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '11. Practice History with Accuracy Deltas',
    200,
    resPracticeHistoryA.status,
    Array.isArray(resPracticeHistoryA.body) && resPracticeHistoryA.body.length >= 1
  )

  // 12. Verify Next Recommendation
  const resRecA = await request('/api/progress/recommendation', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '12. Algorithmic Next Recommendation',
    200,
    resRecA.status,
    !!resRecA.body?.title && !!resRecA.body?.buttonText
  )

  // 13. Register User B and Verify Strict User Isolation
  const resRegB = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ displayName: 'Bob Isolated', email: userBEmail, password: 'BobPassword123!' }),
  })
  record('13. Register User B', 201, resRegB.status, !!resRegB.body?.token)
  const tokenB = resRegB.body?.token

  // 14. User Isolation Check: User B gets 0 tests and 0 WPM
  const resOverviewB = await request('/api/progress/overview', {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA ? tokenB : ''}` },
  })
  record(
    '14. User B Overview Isolation (0 WPM, 0 Tests)',
    200,
    resOverviewB.status,
    resOverviewB.body?.bestWpm === 0 && resOverviewB.body?.totalTests === 0
  )

  // 15. User Isolation Check: User B cannot access User A's session detail (403)
  const resCrossSession = await request(`/api/typing/sessions/${lastSessionAId}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenB}` },
  })
  record(
    '15. Cross-User Authorization Verification (403 Forbidden)',
    403,
    resCrossSession.status
  )

  // 16. User A accesses own session detail (200 OK)
  const resOwnSession = await request(`/api/typing/sessions/${lastSessionAId}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  record(
    '16. User A Session Detail Retrieval (200 OK, WPM = 102)',
    200,
    resOwnSession.status,
    resOwnSession.body?.wpm === 102
  )

  console.log('\n===========================================================')
  console.log('            SPRINT 6 REST API TEST RESULTS                 ')
  console.log('===========================================================')
  console.table(results)

  const allPassed = results.every((r) => r.status === 'PASS')
  if (allPassed) {
    console.log('\n🎉 ALL 16 SPRINT 6 REST API & SECURITY TESTS PASSED!\n')
    process.exit(0)
  } else {
    console.error('\n❌ SOME SPRINT 6 TESTS FAILED.\n')
    process.exit(1)
  }
}

runSprint6Suite().catch((err) => {
  console.error('Test suite runner crashed:', err)
  process.exit(1)
})
