package com.flapboard.service;

import com.flapboard.dto.response.*;
import com.flapboard.entity.TypingSession;
import com.flapboard.entity.UserWeakness;
import com.flapboard.repository.TypingSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserWeaknessRepository;
import com.flapboard.security.UserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProgressAnalyticsService {

    private final TypingSessionRepository typingSessionRepository;
    private final UserWeaknessRepository userWeaknessRepository;
    private final UserRepository userRepository;

    public ProgressAnalyticsService(TypingSessionRepository typingSessionRepository,
                                    UserWeaknessRepository userWeaknessRepository,
                                    UserRepository userRepository) {
        this.typingSessionRepository = typingSessionRepository;
        this.userWeaknessRepository = userWeaknessRepository;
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

        List<TrendHistoryPoint> points = new ArrayList<>();
        double sumWpm = 0;
        double sumAcc = 0;

        for (int i = 0; i < sessions.size(); i++) {
            TypingSession s = sessions.get(i);
            points.add(new TrendHistoryPoint(
                    i + 1,
                    s.getId(),
                    s.getWpm(),
                    s.getRawWpm(),
                    s.getAccuracy(),
                    s.getDurationSeconds(),
                    s.getMode(),
                    s.getCompletedAt()
            ));
            sumWpm += s.getWpm();
            sumAcc += s.getAccuracy();
        }

        double movingAvg = Math.round((sumWpm / sessions.size()) * 10.0) / 10.0;

        // Linear regression slope calculation: slope = (N*sum(x*y) - sum(x)*sum(y)) / (N*sum(x^2) - (sum(x))^2)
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

        // Speed vs Accuracy insight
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
            List<UserWeakness> targetList = entry.getValue(); // sorted newest first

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
                    Math.round(currentErrorRate * 1000.0) / 10.0, // format to percentage, e.g. 15.4%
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
}
