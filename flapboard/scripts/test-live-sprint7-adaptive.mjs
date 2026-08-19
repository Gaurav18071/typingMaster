// Live Automated HTTP Verification for Sprint 7 Adaptive Learning Engine

const BASE_URL = 'http://localhost:8080'

let testsPassed = 0
let testsFailed = 0

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`)
    testsPassed++
  } else {
    console.error(`  [FAIL] ${message}`)
    testsFailed++
  }
}

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })
  const text = await res.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch (e) {
    data = text
  }
  return { status: res.status, data, headers: res.headers }
}

async function runLiveSprint7Suite() {
  console.log('====================================================')
  console.log('SPRINT 7: LIVE ADAPTIVE ENGINE REST API TEST SUITE')
  console.log('====================================================\n')

  const uniqueA = Date.now()
  const userAEmail = `adapt_alice_${uniqueA}@flapboard.dev`
  const userBEmail = `adapt_bob_${uniqueA}@flapboard.dev`
  let tokenA = ''
  let tokenB = ''

  // 1. Register User A
  console.log('Scenario 1: Register User A')
  const regARes = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      displayName: 'Alice Adaptive',
      email: userAEmail,
      password: 'Password123!',
    }),
  })
  assert(regARes.status === 201, 'User A registered with 201 Created')
  assert(Boolean(regARes.data?.token), 'User A received JWT token')
  tokenA = regARes.data?.token

  // 2. Next Plan for Fresh User
  console.log('\nScenario 2: Generate Next Practice Plan for Fresh User')
  const plan1Res = await request('/api/adaptive/next-plan', {
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  assert(plan1Res.status === 200, 'GET /api/adaptive/next-plan returned 200 OK')
  assert(plan1Res.data?.difficultyLevel === 1, 'Initial difficulty is Level 1 (Basic Patterns)')
  assert(plan1Res.data?.primaryTarget === 'TH', 'Default target is TH')
  assert(typeof plan1Res.data?.promptText === 'string' && plan1Res.data.promptText.length > 5, 'Linguistic prompt was generated')
  assert(typeof plan1Res.data?.reason === 'string' && plan1Res.data.reason.length > 10, 'Deterministic reason explains WHY')

  // 3. Evaluate Practice Drill 1 (98% accuracy)
  console.log('\nScenario 3: Submit High Accuracy Practice Drill (98%)')
  const eval1Res = await request('/api/adaptive/evaluate', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({
      target: 'TH',
      difficultyLevel: 1,
      accuracy: 98.0,
      wpm: 75,
      durationSeconds: 30.0,
      errors: 1,
      backspaceCount: 2,
    }),
  })
  assert(eval1Res.status === 200, 'POST /api/adaptive/evaluate returned 200 OK')
  assert(eval1Res.data?.newMastery > 20.0, `Mastery increased to ${eval1Res.data?.newMastery}%`)
  assert(eval1Res.data?.newLevel === 1, 'Maintained Level 1 on first high score')

  // 4. Evaluate Practice Drill 2 (99% accuracy -> triggers Level Escalation)
  console.log('\nScenario 4: Submit Second Consecutive High Score (99% -> Level 2 Escalation)')
  const eval2Res = await request('/api/adaptive/evaluate', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({
      target: 'TH',
      difficultyLevel: 1,
      accuracy: 99.0,
      wpm: 82,
      durationSeconds: 30.0,
      errors: 0,
      backspaceCount: 1,
    }),
  })
  assert(eval2Res.status === 200, 'POST /api/adaptive/evaluate returned 200 OK')
  assert(eval2Res.data?.newLevel === 2, 'Difficulty escalated to Level 2 (Common Vocabulary)')
  assert(eval2Res.data?.levelChange === 1, 'Level change flag is +1')
  assert(eval2Res.data?.evaluationMessage.includes('Level 2'), 'Evaluation message explains promotion to Level 2')

  // 5. Next Plan for Level 2 User
  console.log('\nScenario 5: Generate Plan at Level 2')
  const plan2Res = await request('/api/adaptive/next-plan', {
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  assert(plan2Res.status === 200, 'GET /api/adaptive/next-plan returned 200 OK')
  assert(plan2Res.data?.difficultyLevel === 2, 'Plan generated at Level 2')
  assert(plan2Res.data?.levelName.includes('Common Vocabulary'), 'Level name indicates Common Vocabulary')

  // 6. Difficulty Regression after consecutive poor runs
  console.log('\nScenario 6: Test Difficulty Regression after Consecutive Low Accuracy')
  await request('/api/adaptive/evaluate', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({
      target: 'TH',
      difficultyLevel: 2,
      accuracy: 85.0,
      wpm: 60,
      durationSeconds: 30.0,
    }),
  })
  const regressedRes = await request('/api/adaptive/evaluate', {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({
      target: 'TH',
      difficultyLevel: 2,
      accuracy: 83.0,
      wpm: 58,
      durationSeconds: 30.0,
    }),
  })
  assert(regressedRes.data?.newLevel === 1, 'Difficulty regressed gracefully from Level 2 to Level 1')
  assert(regressedRes.data?.levelChange === -1, 'Level change flag is -1')
  assert(regressedRes.data?.evaluationMessage.includes('Calibrated back to Level 1'), 'Supportive non-punishing feedback provided')

  // 7. Advance Skill to MASTERED Status (>=90%)
  console.log('\nScenario 7: Master a Skill (ER Target >= 90%)')
  for (let i = 0; i < 6; i++) {
    await request('/api/adaptive/evaluate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        target: 'ER',
        difficultyLevel: 1,
        accuracy: 99.5,
        wpm: 90,
        durationSeconds: 30.0,
      }),
    })
  }
  const skillsRes = await request('/api/adaptive/skills', {
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  assert(skillsRes.status === 200, 'GET /api/adaptive/skills returned 200 OK')
  assert(skillsRes.data?.masteredSkills.length >= 1, `Mastered skills count >= 1 (found ${skillsRes.data?.masteredSkills.length})`)
  assert(skillsRes.data?.totalSkillsTracked >= 2, 'Tracks multiple skills (TH and ER)')

  // 8. Adaptive History
  console.log('\nScenario 8: Retrieve Adaptive Practice History')
  const historyRes = await request('/api/adaptive/history', {
    headers: { Authorization: `Bearer ${tokenA}` },
  })
  assert(historyRes.status === 200, 'GET /api/adaptive/history returned 200 OK')
  assert(Array.isArray(historyRes.data) && historyRes.data.length >= 5, `History returns logged sessions (${historyRes.data.length} found)`)

  // 9. User Isolation (User B)
  console.log('\nScenario 9: Security & User Isolation Check (User B)')
  const regBRes = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      displayName: 'Bob Adaptive',
      email: userBEmail,
      password: 'Password123!',
    }),
  })
  tokenB = regBRes.data?.token
  const skillsBRes = await request('/api/adaptive/skills', {
    headers: { Authorization: `Bearer ${tokenB}` },
  })
  assert(skillsBRes.status === 200, 'User B skills profile retrieved')
  assert(skillsBRes.data?.totalSkillsTracked === 0, 'User B has 0 skills (100% isolated from User A)')

  // 10. Unauthorized Access Protection
  console.log('\nScenario 10: Unauthorized Access Rejected')
  const unauthRes = await request('/api/adaptive/skills')
  assert(unauthRes.status === 401, 'Unauthenticated request rejected with 401 Unauthorized')

  console.log('\n====================================================')
  console.log(`TEST SUMMARY: ${testsPassed} PASSED, ${testsFailed} FAILED`)
  console.log('====================================================')

  if (testsFailed > 0) {
    process.exit(1)
  }
}

runLiveSprint7Suite()
