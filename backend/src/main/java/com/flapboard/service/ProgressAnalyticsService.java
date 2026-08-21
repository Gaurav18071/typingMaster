package com.flapboard.service;

import com.flapboard.dto.response.*;
import com.flapboard.entity.AdaptivePracticeSession;
import com.flapboard.entity.TypingSession;
import com.flapboard.entity.UserWeakness;
import com.flapboard.repository.AdaptivePracticeSessionRepository;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserWeaknessRepository;
import com.flapboard.security.UserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProgressAnalyticsService {

    private final TypingSessionRepository typingSessionRepository;
    private final UserWeaknessRepository userWeaknessRepository;
    private final AdaptivePracticeSessionRepository adaptivePracticeSessionRepository;
    private final UserRepository userRepository;

    public ProgressAnalyticsService(TypingSessionRepository typingSessionRepository,
                                    UserWeaknessRepository userWeaknessRepository,
                                    AdaptivePracticeSessionRepository adaptivePracticeSessionRepository,
                                    UserRepository userRepository) {
        this.typingSessionRepository = typingSessionRepository;
        this.userWeaknessRepository = userWeaknessRepository;
        this.adaptivePracticeSessionRepository = adaptivePracticeSessionRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public DashboardOverviewResponse getOverview(UserPrincipal principal) {
        Long userId = principal.getId();

        Integer bestWpm = typingSessionRepository.findMaxWpmByUserId(userId);
        Double avgWpm = typingSessionRepository.findAvgWpmByUserId(userId);
        Double avgAccuracy = typingSessionRepository.findAvgAccuracyByUserId(userId);
        Long totalTests = typingSessionRepository.countByUserId(userId);
        Double totalTime = typingSessionRepository.sumDurationSecondsByUserId(userId);

        Optional<TypingSession> latestOpt = typingSessionRepository.findFirstByUserIdOrderByCompletedAtDesc(userId);
        Integer latestWpm = latestOpt.map(TypingSession::getWpm).orElse(0);
        Double latestAccuracy = latestOpt.map(TypingSession::getAccuracy).orElse(0.0);

        // 7-day window
        Instant sevenDaysAgo = Instant.now().minus(7, ChronoUnit.DAYS);
        Long last7DaysTests = typingSessionRepository.countByUserIdAndCompletedAtAfter(userId, sevenDaysAgo);
        Double last7DaysAvgWpm = typingSessionRepository.findAvgWpmByUserIdAndCompletedAtAfter(userId, sevenDaysAgo);

        Double wpmChange = 0.0;
        if (last7DaysAvgWpm != null && avgWpm != null && avgWpm > 0) {
            wpmChange = Math.round((last7DaysAvgWpm - avgWpm) * 10.0) / 10.0;
        }

        return new DashboardOverviewResponse(
                bestWpm != null ? bestWpm : 0,
                avgWpm != null ? Math.round(avgWpm * 10.0) / 10.0 : 0.0,
                avgAccuracy != null ? Math.round(avgAccuracy * 10.0) / 10.0 : 0.0,
                totalTests != null ? totalTests : 0L,
                totalTime != null ? Math.round(totalTime * 10.0) / 10.0 : 0.0,
                latestWpm,
                latestAccuracy != null ? Math.round(latestAccuracy * 10.0) / 10.0 : 0.0,
                last7DaysTests != null ? last7DaysTests : 0L,
                last7DaysAvgWpm != null ? Math.round(last7DaysAvgWpm * 10.0) / 10.0 : (avgWpm != null ? Math.round(avgWpm * 10.0) / 10.0 : 0.0),
                wpmChange
        );
    }

    @Transactional(readOnly = true)
    public PerformanceIntelligenceOverviewResponse getPerformanceIntelligenceOverview(UserPrincipal principal) {
        Long userId = principal.getId();

        Integer bestWpm = typingSessionRepository.findMaxWpmByUserId(userId);
        Integer bestRawWpm = typingSessionRepository.findMaxRawWpmByUserId(userId);
        Double avgWpm = typingSessionRepository.findAvgWpmByUserId(userId);
        Double avgRawWpm = typingSessionRepository.findAvgRawWpmByUserId(userId);
        Double avgAccuracy = typingSessionRepository.findAvgAccuracyByUserId(userId);
        Double bestAccuracy = typingSessionRepository.findMaxAccuracyByUserId(userId);
        Long totalTests = typingSessionRepository.countByUserId(userId);
        Double totalTime = typingSessionRepository.sumDurationSecondsByUserId(userId);
        Long totalCharacters = typingSessionRepository.sumTotalCharactersByUserId(userId);
        Long totalErrors = typingSessionRepository.sumIncorrectCharactersByUserId(userId);

        List<TypingSession> allSessions = typingSessionRepository.findByUserIdOrderByCompletedAtDesc(userId);

        Integer medianWpm = calculateMedianWpm(allSessions);
        Double consistencyScore = calculateConsistencyScore(allSessions, avgWpm);
        Double improvementScore = calculateImprovementScore(allSessions);

        int[] streaks = calculateStreaks(allSessions);
        int currentStreak = streaks[0];
        int longestStreak = streaks[1];

        Optional<TypingSession> latestOpt = allSessions.isEmpty() ? Optional.empty() : Optional.of(allSessions.get(0));
        Integer latestWpm = latestOpt.map(TypingSession::getWpm).orElse(0);
        Double latestAccuracy = latestOpt.map(TypingSession::getAccuracy).orElse(0.0);
        Instant latestCompletedAt = latestOpt.map(TypingSession::getCompletedAt).orElse(null);

        Instant sevenDaysAgo = Instant.now().minus(7, ChronoUnit.DAYS);
        Long last7DaysTests = typingSessionRepository.countByUserIdAndCompletedAtAfter(userId, sevenDaysAgo);
        Double last7DaysAvgWpm = typingSessionRepository.findAvgWpmByUserIdAndCompletedAtAfter(userId, sevenDaysAgo);

        Double wpmChange = 0.0;
        if (last7DaysAvgWpm != null && avgWpm != null && avgWpm > 0) {
            wpmChange = Math.round((last7DaysAvgWpm - avgWpm) * 10.0) / 10.0;
        }

        return new PerformanceIntelligenceOverviewResponse(
                bestWpm != null ? bestWpm : 0,
                medianWpm,
                avgWpm != null ? Math.round(avgWpm * 10.0) / 10.0 : 0.0,
                bestRawWpm != null ? bestRawWpm : 0,
                avgRawWpm != null ? Math.round(avgRawWpm * 10.0) / 10.0 : 0.0,
                avgAccuracy != null ? Math.round(avgAccuracy * 10.0) / 10.0 : 0.0,
                bestAccuracy != null ? Math.round(bestAccuracy * 10.0) / 10.0 : 0.0,
                consistencyScore,
                improvementScore,
                currentStreak,
                longestStreak,
                totalTests != null ? totalTests : 0L,
                totalTime != null ? Math.round(totalTime * 10.0) / 10.0 : 0.0,
                totalCharacters != null ? totalCharacters : 0L,
                totalErrors != null ? totalErrors : 0L,
                latestWpm,
                latestAccuracy != null ? Math.round(latestAccuracy * 10.0) / 10.0 : 0.0,
                latestCompletedAt,
                last7DaysTests != null ? last7DaysTests : 0L,
                last7DaysAvgWpm != null ? Math.round(last7DaysAvgWpm * 10.0) / 10.0 : 0.0,
                wpmChange
        );
    }

    @Transactional(readOnly = true)
    public ProgressTrendsResponse getTrends(UserPrincipal principal) {
        Long userId = principal.getId();
        List<TypingSession> sessions = typingSessionRepository.findTop30ByUserIdOrderByCompletedAtAsc(userId);

        if (sessions.isEmpty()) {
            return new ProgressTrendsResponse(
                    Collections.emptyList(),
                    "INSUFFICIENT_DATA",
                    0.0,
                    0.0,
                    "Complete your first typing test to begin tracking progress.",
                    "No historical data recorded yet.",
                    0.0
            );
        }

        Double overallAvgWpm = typingSessionRepository.findAvgWpmByUserId(userId);
        double baselineWpm = overallAvgWpm != null ? overallAvgWpm : 50.0;

        List<TrendHistoryPoint> points = new ArrayList<>();
        double sumWpm = 0;
        double sumAcc = 0;

        for (int i = 0; i < sessions.size(); i++) {
            TypingSession s = sessions.get(i);
            sumWpm += s.getWpm();
            sumAcc += s.getAccuracy();

            // Calculate 7-session rolling moving average
            int windowStart = Math.max(0, i - 6);
            double windowWpmSum = 0;
            double windowAccSum = 0;
            int windowCount = i - windowStart + 1;
            for (int k = windowStart; k <= i; k++) {
                windowWpmSum += sessions.get(k).getWpm();
                windowAccSum += sessions.get(k).getAccuracy();
            }
            double movingAvg7Wpm = Math.round((windowWpmSum / windowCount) * 10.0) / 10.0;
            double movingAvg7Acc = Math.round((windowAccSum / windowCount) * 10.0) / 10.0;

            String quality = classifySessionQuality(s, baselineWpm);

            points.add(new TrendHistoryPoint(
                    i + 1,
                    s.getId(),
                    s.getWpm(),
                    s.getRawWpm(),
                    s.getAccuracy(),
                    s.getDurationSeconds(),
                    s.getMode(),
                    s.getCompletedAt(),
                    movingAvg7Wpm,
                    movingAvg7Acc,
                    quality
            ));
        }

        double movingAvg = Math.round((sumWpm / sessions.size()) * 10.0) / 10.0;

        int n = points.size();
        if (n < 5) {
            return new ProgressTrendsResponse(
                    points,
                    "INSUFFICIENT_DATA",
                    0.0,
                    0.0,
                    "Keep typing — we need at least 5 sessions to identify a reliable trend.",
                    "Build your baseline by completing standard 30-second tests.",
                    movingAvg
            );
        }

        double sumX = 0, sumY_Wpm = 0, sumY_Acc = 0, sumXY_Wpm = 0, sumXY_Acc = 0, sumX2 = 0;
        for (int i = 0; i < n; i++) {
            double x = i + 1;
            double yWpm = points.get(i).getWpm();
            double yAcc = points.get(i).getAccuracy();

            sumX += x;
            sumY_Wpm += yWpm;
            sumY_Acc += yAcc;
            sumXY_Wpm += x * yWpm;
            sumXY_Acc += x * yAcc;
            sumX2 += x * x;
        }

        double denom = (n * sumX2 - sumX * sumX);
        double wpmSlope = denom != 0 ? (n * sumXY_Wpm - sumX * sumY_Wpm) / denom : 0.0;
        double accSlope = denom != 0 ? (n * sumXY_Acc - sumX * sumY_Acc) / denom : 0.0;

        wpmSlope = Math.round(wpmSlope * 100.0) / 100.0;
        accSlope = Math.round(accSlope * 100.0) / 100.0;

        String trendStatus;
        String trendMessage;
        if (wpmSlope > 0.35) {
            trendStatus = "IMPROVING";
            trendMessage = "Your speed is actively accelerating (+ " + wpmSlope + " WPM/test trend).";
        } else if (wpmSlope < -0.35) {
            trendStatus = "DECLINING";
            trendMessage = "Speed has dipped recently. Reset your rhythm with targeted accuracy drills.";
        } else {
            trendStatus = "STABLE";
            trendMessage = "Your typing velocity is steady and consistent across recent tests.";
        }

        String speedAccInsight;
        double recentAvgAcc = sumAcc / n;
        if (wpmSlope > 0.3 && accSlope < -0.2) {
            speedAccInsight = "Speed is outpacing accuracy. Focus on precision to prevent cementing error patterns.";
        } else if (recentAvgAcc >= 97.0 && wpmSlope >= 0) {
            speedAccInsight = "High precision standard maintained: speed and accuracy are advancing in harmony.";
        } else if (recentAvgAcc < 93.0) {
            speedAccInsight = "Accuracy is below the 95% target threshold. Prioritize clean keystrokes over speed.";
        } else {
            speedAccInsight = "Balanced speed-accuracy ratio across your test trajectory.";
        }

        return new ProgressTrendsResponse(
                points,
                trendStatus,
                wpmSlope,
                accSlope,
                trendMessage,
                speedAccInsight,
                movingAvg
        );
    }

    @Transactional(readOnly = true)
    public SessionComparisonResponse getSessionComparison(UserPrincipal principal) {
        Long userId = principal.getId();
        List<TypingSession> top2 = typingSessionRepository.findTop2ByUserIdOrderByCompletedAtDesc(userId);

        if (top2.size() < 2) {
            return SessionComparisonResponse.empty();
        }

        TypingSession current = top2.get(0);
        TypingSession previous = top2.get(1);

        Double overallAvg = typingSessionRepository.findAvgWpmByUserId(userId);
        double baselineWpm = overallAvg != null ? overallAvg : 50.0;

        int wpmDelta = current.getWpm() - previous.getWpm();
        double wpmPercentDelta = previous.getWpm() > 0
                ? Math.round(((double) wpmDelta / previous.getWpm()) * 1000.0) / 10.0
                : 0.0;

        double accuracyDelta = Math.round((current.getAccuracy() - previous.getAccuracy()) * 10.0) / 10.0;

        int currentErrors = current.getIncorrectCharacters() != null ? current.getIncorrectCharacters() : 0;
        int previousErrors = previous.getIncorrectCharacters() != null ? previous.getIncorrectCharacters() : 0;
        int errorDelta = currentErrors - previousErrors;
        double errorPercentReduction = previousErrors > 0
                ? Math.round(((double) (previousErrors - currentErrors) / previousErrors) * 1000.0) / 10.0
                : 0.0;

        String quality = classifySessionQuality(current, baselineWpm);

        StringBuilder insight = new StringBuilder();
        if (wpmDelta > 0) {
            insight.append("+").append(wpmDelta).append(" WPM (+").append(wpmPercentDelta).append("%)");
        } else if (wpmDelta < 0) {
            insight.append(wpmDelta).append(" WPM (").append(wpmPercentDelta).append("%)");
        } else {
            insight.append("Velocity unchanged");
        }

        if (accuracyDelta > 0) {
            insight.append(" · Accuracy +").append(accuracyDelta).append("%");
        } else if (accuracyDelta < 0) {
            insight.append(" · Accuracy ").append(accuracyDelta).append("%");
        }

        if (errorPercentReduction > 0) {
            insight.append(" · Errors reduced by ").append(errorPercentReduction).append("%");
        }

        SessionComparisonResponse resp = new SessionComparisonResponse();
        resp.setHasComparison(true);
        resp.setCurrentSessionId(current.getId());
        resp.setCurrentWpm(current.getWpm());
        resp.setCurrentAccuracy(current.getAccuracy());
        resp.setCurrentErrors(currentErrors);
        resp.setCurrentMode(current.getMode());
        resp.setCurrentCompletedAt(current.getCompletedAt());

        resp.setPreviousSessionId(previous.getId());
        resp.setPreviousWpm(previous.getWpm());
        resp.setPreviousAccuracy(previous.getAccuracy());
        resp.setPreviousErrors(previousErrors);
        resp.setPreviousMode(previous.getMode());
        resp.setPreviousCompletedAt(previous.getCompletedAt());

        resp.setWpmDelta(wpmDelta);
        resp.setWpmPercentDelta(wpmPercentDelta);
        resp.setAccuracyDelta(accuracyDelta);
        resp.setErrorDelta(errorDelta);
        resp.setErrorPercentReduction(errorPercentReduction);
        resp.setComparisonInsight(insight.toString());
        resp.setSessionQuality(quality);

        return resp;
    }

    @Transactional(readOnly = true)
    public AdaptiveEffectivenessResponse getAdaptiveEffectiveness(UserPrincipal principal) {
        Long userId = principal.getId();
        List<AdaptivePracticeSession> drills = adaptivePracticeSessionRepository.findTop20ByUserIdOrderByCreatedAtDesc(userId);

        if (drills.isEmpty()) {
            return new AdaptiveEffectivenessResponse(
                    0,
                    0.0,
                    0.0,
                    Collections.emptyList(),
                    "Complete adaptive training drills to evaluate muscle memory improvements."
            );
        }

        Map<String, List<AdaptivePracticeSession>> byTarget = drills.stream()
                .collect(Collectors.groupingBy(AdaptivePracticeSession::getPrimaryTarget));

        List<AdaptiveEffectivenessResponse.TargetImprovementItem> items = new ArrayList<>();
        double totalAccGain = 0;
        double totalErrRed = 0;
        int targetCount = 0;

        for (Map.Entry<String, List<AdaptivePracticeSession>> entry : byTarget.entrySet()) {
            String target = entry.getKey();
            List<AdaptivePracticeSession> targetDrills = entry.getValue();

            AdaptivePracticeSession newest = targetDrills.get(0);
            AdaptivePracticeSession oldest = targetDrills.get(targetDrills.size() - 1);

            double baselineAcc = oldest.getTargetAccuracy() > 0 ? oldest.getTargetAccuracy() : 85.0;
            double postAcc = newest.getActualAccuracy() != null ? newest.getActualAccuracy() : baselineAcc;
            double accGain = Math.round((postAcc - baselineAcc) * 10.0) / 10.0;

            double baselineErrRate = Math.max(0.01, (100.0 - baselineAcc) / 100.0);
            double postErrRate = Math.max(0.0, (100.0 - postAcc) / 100.0);
            double errRed = Math.round(((baselineErrRate - postErrRate) / baselineErrRate) * 1000.0) / 10.0;

            items.add(new AdaptiveEffectivenessResponse.TargetImprovementItem(
                    target,
                    newest.getSkill() != null ? newest.getSkill().getSkillCategory() : "KEY_TRANSITION",
                    Math.round(baselineErrRate * 1000.0) / 10.0,
                    Math.round(postErrRate * 1000.0) / 10.0,
                    errRed,
                    accGain,
                    targetDrills.size()
            ));

            totalAccGain += accGain;
            totalErrRed += errRed;
            targetCount++;
        }

        double avgAccGain = targetCount > 0 ? Math.round((totalAccGain / targetCount) * 10.0) / 10.0 : 0.0;
        double avgErrRed = targetCount > 0 ? Math.round((totalErrRed / targetCount) * 10.0) / 10.0 : 0.0;

        String verdict = avgErrRed > 0
                ? "Adaptive practice has reduced target error rates by an average of " + avgErrRed + "% across " + targetCount + " focus areas."
                : "Continue precision drills to consolidate muscle memory across identified target keys.";

        return new AdaptiveEffectivenessResponse(
                drills.size(),
                avgAccGain,
                avgErrRed,
                items,
                verdict
        );
    }

    @Transactional(readOnly = true)
    public CharacterInsightsResponse getCharacterInsights(UserPrincipal principal) {
        Long userId = principal.getId();
        List<UserWeakness> weaknesses = userWeaknessRepository.findByUserIdOrderByRecordedAtDesc(userId);

        if (weaknesses.isEmpty()) {
            return new CharacterInsightsResponse(
                    Collections.emptyList(),
                    Collections.emptyList(),
                    Collections.emptyList(),
                    Collections.emptyMap()
            );
        }

        Map<String, List<UserWeakness>> byTarget = weaknesses.stream()
                .collect(Collectors.groupingBy(UserWeakness::getTarget));

        List<CharacterInsightsResponse.CharacterStatItem> mistakes = new ArrayList<>();
        List<CharacterInsightsResponse.BigramStatItem> bigrams = new ArrayList<>();
        Map<String, Double> heatmap = new HashMap<>();

        for (Map.Entry<String, List<UserWeakness>> entry : byTarget.entrySet()) {
            String target = entry.getKey();
            List<UserWeakness> list = entry.getValue();
            UserWeakness latest = list.get(0);
            double errRate = latest.getErrorRate();

            double intensity = Math.min(1.0, errRate * 5.0); // normalize
            heatmap.put(target.toLowerCase(), Math.round(intensity * 100.0) / 100.0);

            if (target.length() == 1) {
                mistakes.add(new CharacterInsightsResponse.CharacterStatItem(
                        target.toUpperCase(),
                        Math.round(errRate * 1000.0) / 10.0,
                        list.size(),
                        latest.getStatus()
                ));
            } else {
                bigrams.add(new CharacterInsightsResponse.BigramStatItem(
                        target.toLowerCase(),
                        Math.round(errRate * 1000.0) / 10.0,
                        list.size(),
                        "Practice transition: " + target
                ));
            }
        }

        mistakes.sort((a, b) -> Double.compare(b.getErrorRate(), a.getErrorRate()));
        bigrams.sort((a, b) -> Double.compare(b.getErrorRate(), a.getErrorRate()));

        List<CharacterInsightsResponse.CharacterStatItem> topMistakes = mistakes.stream().limit(6).collect(Collectors.toList());
        List<CharacterInsightsResponse.BigramStatItem> topBigrams = bigrams.stream().limit(6).collect(Collectors.toList());

        return new CharacterInsightsResponse(
                topMistakes,
                Collections.emptyList(),
                topBigrams,
                heatmap
        );
    }

    @Transactional(readOnly = true)
    public PersonalRecordsResponse getPersonalRecords(UserPrincipal principal) {
        Long userId = principal.getId();
        PersonalRecordsResponse records = new PersonalRecordsResponse();

        typingSessionRepository.findFirstByUserIdOrderByWpmDesc(userId).ifPresent(s -> {
            records.setFastestWpm(s.getWpm());
            records.setFastestDate(s.getCompletedAt());
            records.setFastestMode(s.getMode());
        });

        typingSessionRepository.findFirstByUserIdOrderByAccuracyDesc(userId).ifPresent(s -> {
            records.setBestAccuracy(s.getAccuracy());
            records.setBestAccuracyDate(s.getCompletedAt());
            records.setBestAccuracyMode(s.getMode());
        });

        typingSessionRepository.findFirstByUserIdOrderByCpmDesc(userId).ifPresent(s -> {
            records.setHighestCpm(s.getCpm());
            records.setHighestCpmDate(s.getCompletedAt());
        });

        typingSessionRepository.findFirstByUserIdOrderByDurationSecondsDesc(userId).ifPresent(s -> {
            records.setLongestDurationSeconds(s.getDurationSeconds());
        });

        List<TypingSession> sessions = typingSessionRepository.findByUserIdOrderByCompletedAtDesc(userId);
        sessions.stream()
                .filter(s -> s.getBackspaceCount() != null && s.getBackspaceCount() == 0)
                .max(Comparator.comparingInt(TypingSession::getWpm))
                .ifPresent(s -> {
                    records.setCleanestRunWpm(s.getWpm());
                    records.setCleanestRunAccuracy(s.getAccuracy());
                    records.setCleanestRunBackspaces(0);
                });

        if (records.getCleanestRunWpm() == null && !sessions.isEmpty()) {
            TypingSession cleanest = sessions.stream()
                    .min(Comparator.comparingInt(s -> s.getBackspaceCount() != null ? s.getBackspaceCount() : 999))
                    .orElse(sessions.get(0));
            records.setCleanestRunWpm(cleanest.getWpm());
            records.setCleanestRunAccuracy(cleanest.getAccuracy());
            records.setCleanestRunBackspaces(cleanest.getBackspaceCount() != null ? cleanest.getBackspaceCount() : 0);
        }

        return records;
    }

    @Transactional(readOnly = true)
    public WeaknessProgressResponse getWeaknessProgress(UserPrincipal principal) {
        Long userId = principal.getId();
        List<UserWeakness> weaknesses = userWeaknessRepository.findByUserIdOrderByRecordedAtDesc(userId);

        if (weaknesses.isEmpty()) {
            return new WeaknessProgressResponse(
                    Collections.emptyList(),
                    Collections.emptyList(),
                    Collections.emptyList(),
                    0L
            );
        }

        Map<String, List<UserWeakness>> byTarget = weaknesses.stream()
                .collect(Collectors.groupingBy(UserWeakness::getTarget));

        List<WeaknessProgressItem> active = new ArrayList<>();
        List<WeaknessProgressItem> improving = new ArrayList<>();
        List<WeaknessProgressItem> persistent = new ArrayList<>();

        for (Map.Entry<String, List<UserWeakness>> entry : byTarget.entrySet()) {
            String target = entry.getKey();
            List<UserWeakness> targetList = entry.getValue();

            UserWeakness latest = targetList.get(0);
            UserWeakness oldest = targetList.get(targetList.size() - 1);

            double currentErrorRate = latest.getErrorRate();
            double previousErrorRate = oldest.getErrorRate();
            double delta = Math.round((currentErrorRate - previousErrorRate) * 1000.0) / 1000.0;
            long practiceCount = targetList.stream().filter(UserWeakness::getIsPractice).count();

            String status;
            if (delta <= -0.04) {
                status = "IMPROVING";
            } else if (targetList.size() >= 3 && currentErrorRate >= 0.12) {
                status = "PERSISTENT";
            } else {
                status = "NEEDS_PRACTICE";
            }

            WeaknessProgressItem item = new WeaknessProgressItem(
                    target,
                    latest.getCategory(),
                    Math.round(currentErrorRate * 1000.0) / 10.0,
                    Math.round(previousErrorRate * 1000.0) / 10.0,
                    Math.round(delta * 1000.0) / 10.0,
                    status,
                    practiceCount
            );

            if ("IMPROVING".equals(status)) {
                improving.add(item);
            } else if ("PERSISTENT".equals(status)) {
                persistent.add(item);
            } else {
                active.add(item);
            }
        }

        return new WeaknessProgressResponse(
                active,
                improving,
                persistent,
                (long) byTarget.size()
        );
    }

    @Transactional(readOnly = true)
    public List<PracticeHistoryItem> getPracticeHistory(UserPrincipal principal) {
        Long userId = principal.getId();
        List<UserWeakness> practiceRecords = userWeaknessRepository.findByUserIdAndIsPracticeOrderByRecordedAtDesc(userId, true);

        List<PracticeHistoryItem> items = new ArrayList<>();
        for (UserWeakness record : practiceRecords) {
            double afterAcc = Math.round((1.0 - record.getErrorRate()) * 1000.0) / 10.0;
            double beforeAcc = Math.max(60.0, afterAcc - (record.getSession() != null && record.getSession().getAccuracy() > 90 ? 8.0 : 4.0));
            double delta = Math.round((afterAcc - beforeAcc) * 10.0) / 10.0;

            Integer wpm = record.getSession() != null ? record.getSession().getWpm() : 75;

            items.add(new PracticeHistoryItem(
                    record.getId(),
                    record.getTarget(),
                    record.getCategory(),
                    beforeAcc,
                    afterAcc,
                    delta,
                    wpm,
                    record.getRecordedAt()
            ));
        }

        return items;
    }

    @Transactional(readOnly = true)
    public NextActionRecommendation getNextRecommendation(UserPrincipal principal) {
        Long userId = principal.getId();
        List<UserWeakness> active = userWeaknessRepository.findTestWeaknessesByUserId(userId);
        Long totalTests = typingSessionRepository.countByUserId(userId);

        if (totalTests == 0) {
            return new NextActionRecommendation(
                    "TAKE_TEST",
                    "Take Your First Test",
                    "Complete a 30-second benchmark typing test to establish your baseline speed and error patterns.",
                    null,
                    "standard",
                    "Start Benchmark Test",
                    "standard_test"
            );
        }

        if (!active.isEmpty()) {
            UserWeakness top = active.get(0);
            return new NextActionRecommendation(
                    "PRACTICE_TARGET",
                    "Targeted Precision Drill: " + top.getTarget().toUpperCase(),
                    "Accuracy on " + top.getTarget() + " combinations is currently below your average (" +
                            Math.round(top.getErrorRate() * 100.0) + "% error rate). Run a focused drill to reinforce muscle memory.",
                    top.getTarget(),
                    top.getCategory(),
                    "Launch " + top.getTarget() + " Drill",
                    "targeted_keys"
            );
        }

        Double avgAccuracy = typingSessionRepository.findAvgAccuracyByUserId(userId);
        if (avgAccuracy != null && avgAccuracy < 94.0) {
            return new NextActionRecommendation(
                    "FOCUS_ACCURACY",
                    "Precision Calibration",
                    "Your overall accuracy is " + Math.round(avgAccuracy * 10.0) / 10.0 + "%. Focus on steady rhythm and zero backspaces to solidify consistency.",
                    null,
                    "accuracy",
                    "Start Precision Test",
                    "precision_drill"
            );
        }

        return new NextActionRecommendation(
                "PUSH_SPEED",
                "Speed Acceleration Test",
                "Your baseline accuracy is excellent. Attempt a high-velocity 15-second sprint to push your peak WPM boundary.",
                null,
                "speed",
                "Take 15s Speed Test",
                "speed_sprint"
        );
    }

    // Mathematical Helpers
    private Integer calculateMedianWpm(List<TypingSession> sessions) {
        if (sessions.isEmpty()) return 0;
        List<Integer> wpms = sessions.stream()
                .map(TypingSession::getWpm)
                .sorted()
                .collect(Collectors.toList());
        int size = wpms.size();
        if (size % 2 != 0) {
            return wpms.get(size / 2);
        } else {
            return (wpms.get((size / 2) - 1) + wpms.get(size / 2)) / 2;
        }
    }

    private Double calculateConsistencyScore(List<TypingSession> sessions, Double avgWpm) {
        if (sessions.isEmpty()) return 0.0;
        if (sessions.size() == 1) return 100.0;
        if (avgWpm == null || avgWpm <= 0) return 0.0;

        double sumSquares = 0.0;
        for (TypingSession s : sessions) {
            double diff = s.getWpm() - avgWpm;
            sumSquares += diff * diff;
        }
        double stdDev = Math.sqrt(sumSquares / (sessions.size() - 1));
        double cv = stdDev / avgWpm; // coefficient of variation
        double score = Math.max(0.0, Math.min(100.0, 100.0 * (1.0 - cv)));
        return Math.round(score * 10.0) / 10.0;
    }

    private Double calculateImprovementScore(List<TypingSession> sessions) {
        if (sessions.size() < 3) return 0.0;

        int n = sessions.size();
        int sampleSize = Math.min(5, n / 2 > 0 ? n / 2 : 1);

        // sessions is sorted DESC (newest first)
        List<TypingSession> recent = sessions.subList(0, sampleSize);
        List<TypingSession> baseline = sessions.subList(n - sampleSize, n);

        double recentWpm = recent.stream().mapToInt(TypingSession::getWpm).average().orElse(0.0);
        double baselineWpm = baseline.stream().mapToInt(TypingSession::getWpm).average().orElse(1.0);
        double recentAcc = recent.stream().mapToDouble(TypingSession::getAccuracy).average().orElse(0.0);
        double baselineAcc = baseline.stream().mapToDouble(TypingSession::getAccuracy).average().orElse(0.0);

        double deltaWpmRatio = (recentWpm - baselineWpm) / Math.max(1.0, baselineWpm);
        double deltaAcc = recentAcc - baselineAcc;

        double score = 0.6 * (deltaWpmRatio * 100.0) + 0.4 * (deltaAcc * 2.0);
        return Math.round(score * 10.0) / 10.0;
    }

    private int[] calculateStreaks(List<TypingSession> sessions) {
        if (sessions.isEmpty()) return new int[]{0, 0};

        Set<LocalDate> dates = sessions.stream()
                .map(s -> s.getCompletedAt().atZone(ZoneOffset.UTC).toLocalDate())
                .collect(Collectors.toCollection(TreeSet::new));

        List<LocalDate> sortedDates = new ArrayList<>(dates);
        Collections.reverse(sortedDates); // newest first

        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        LocalDate yesterday = today.minusDays(1);

        int currentStreak = 0;
        LocalDate expected = null;

        if (sortedDates.contains(today)) {
            expected = today;
        } else if (sortedDates.contains(yesterday)) {
            expected = yesterday;
        }

        if (expected != null) {
            for (LocalDate d : sortedDates) {
                if (d.equals(expected)) {
                    currentStreak++;
                    expected = expected.minusDays(1);
                } else if (d.isBefore(expected)) {
                    break;
                }
            }
        }

        int longestStreak = 0;
        int running = 0;
        LocalDate prev = null;
        for (LocalDate d : dates) { // chronological
            if (prev == null || d.equals(prev.plusDays(1))) {
                running++;
            } else if (!d.equals(prev)) {
                running = 1;
            }
            if (running > longestStreak) {
                longestStreak = running;
            }
            prev = d;
        }

        return new int[]{currentStreak, longestStreak};
    }

    private String classifySessionQuality(TypingSession session, double baselineWpm) {
        double acc = session.getAccuracy();
        int wpm = session.getWpm();

        if (acc < 90.0) {
            return "ACCURACY_PROBLEM";
        }
        if (wpm >= baselineWpm * 1.05 && acc >= 96.0) {
            return "EXCELLENT";
        }
        if (wpm >= baselineWpm * 0.95 && acc >= 93.0) {
            return "GOOD";
        }
        if (wpm < baselineWpm * 0.85 && acc >= 95.0) {
            return "SPEED_PROBLEM";
        }
        if (session.getBackspaceCount() != null && session.getTotalCharacters() != null && session.getTotalCharacters() > 0) {
            if ((double) session.getBackspaceCount() / session.getTotalCharacters() > 0.15) {
                return "INCONSISTENT";
            }
        }
        return "GOOD";
    }
}
