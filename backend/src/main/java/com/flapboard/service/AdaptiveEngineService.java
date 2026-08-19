package com.flapboard.service;

import com.flapboard.dto.request.SubmitPracticeEvaluationRequest;
import com.flapboard.dto.response.*;
import com.flapboard.entity.AdaptivePracticeSession;
import com.flapboard.entity.User;
import com.flapboard.entity.UserSkill;
import com.flapboard.entity.UserWeakness;
import com.flapboard.exception.ResourceNotFoundException;
import com.flapboard.repository.AdaptivePracticeSessionRepository;
import com.flapboard.repository.UserRepository;
import com.flapboard.repository.UserSkillRepository;
import com.flapboard.repository.UserWeaknessRepository;
import com.flapboard.security.UserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AdaptiveEngineService {

    private final UserSkillRepository userSkillRepository;
    private final AdaptivePracticeSessionRepository adaptivePracticeSessionRepository;
    private final UserWeaknessRepository userWeaknessRepository;
    private final UserRepository userRepository;

    // Linguistic vocabulary mapping for deterministic prompt generation
    private static final Map<String, List<String>> LEVEL1_PATTERNS = Map.ofEntries(
            Map.entry("th", List.of("th", "the", "that", "this", "then", "them", "with", "path", "both", "math")),
            Map.entry("er", List.of("er", "her", "per", "other", "after", "order", "water", "paper", "power", "amber")),
            Map.entry("in", List.of("in", "into", "main", "rain", "line", "mind", "find", "kind", "point", "train")),
            Map.entry("st", List.of("st", "stay", "star", "fast", "most", "just", "past", "step", "stop", "rest")),
            Map.entry("re", List.of("re", "read", "rest", "real", "render", "return", "record", "ready", "repeat", "reduce")),
            Map.entry("an", List.of("an", "and", "than", "want", "clean", "balance", "stand", "hand", "change", "plan")),
            Map.entry("on", List.of("on", "one", "only", "motion", "console", "focus", "signal", "action", "button", "control")),
            Map.entry("at", List.of("at", "that", "what", "gate", "track", "craft", "state", "matter", "format", "pattern")),
            Map.entry("he", List.of("he", "her", "the", "when", "then", "other", "their", "where", "ahead", "scheme")),
            Map.entry("ed", List.of("ed", "used", "worked", "looked", "turned", "speed", "render", "boarded", "arrived", "shifted")),
            Map.entry("nd", List.of("nd", "and", "sound", "ground", "find", "stand", "send", "mind", "blend", "expand")),
            Map.entry("or", List.of("or", "for", "work", "word", "order", "board", "platform", "focus", "record", "motor")),
            Map.entry("r", List.of("r", "are", "from", "her", "there", "their", "other", "render", "craft", "track")),
            Map.entry("e", List.of("e", "the", "be", "have", "there", "they", "we", "see", "even", "these")),
            Map.entry("t", List.of("t", "to", "that", "it", "not", "at", "this", "but", "time", "track")),
            Map.entry("s", List.of("s", "say", "she", "so", "see", "some", "these", "signal", "console", "speed"))
    );

    private static final Map<String, List<String>> LEVEL2_WORDS = Map.ofEntries(
            Map.entry("th", List.of("there", "their", "think", "three", "thing", "thought", "through", "together", "method", "author")),
            Map.entry("er", List.of("render", "server", "driver", "barrier", "matter", "better", "letter", "modern", "pattern", "number")),
            Map.entry("in", List.of("inside", "signal", "motion", "engine", "begin", "during", "machine", "window", "string", "spring")),
            Map.entry("st", List.of("master", "custom", "system", "status", "stream", "street", "strong", "listen", "faster", "forest")),
            Map.entry("re", List.of("require", "result", "restore", "respond", "direct", "recent", "remain", "report", "return", "record")),
            Map.entry("an", List.of("balance", "channel", "signal", "standard", "annual", "transit", "manner", "command", "danger", "glance")),
            Map.entry("on", List.of("condition", "section", "version", "station", "portion", "friction", "motion", "action", "lesson", "button")),
            Map.entry("at", List.of("format", "pattern", "plate", "status", "matrix", "battery", "native", "matter", "craft", "track")),
            Map.entry("he", List.of("where", "ahead", "scheme", "sphere", "theory", "theme", "gather", "breathe", "whether", "rhythm")),
            Map.entry("ed", List.of("rendered", "mastered", "recorded", "shifted", "checked", "boarded", "arrived", "started", "trained", "tested")),
            Map.entry("nd", List.of("command", "expand", "second", "beyond", "island", "defend", "depend", "refund", "sound", "ground")),
            Map.entry("or", List.of("vector", "sensor", "factor", "sector", "monitor", "anchor", "author", "flavor", "harbor", "mirror")),
            Map.entry("r", List.of("render", "server", "barrier", "transfer", "driver", "record", "return", "require", "craft", "direct")),
            Map.entry("e", List.of("experience", "element", "develop", "different", "general", "precise", "level", "service", "engine", "clean")),
            Map.entry("t", List.of("terminal", "transit", "target", "talent", "status", "structure", "output", "pattern", "matter", "format")),
            Map.entry("s", List.of("system", "signal", "status", "session", "sensor", "stream", "series", "symbol", "scale", "split"))
    );

    private static final Map<String, List<String>> LEVEL3_PHRASES = Map.ofEntries(
            Map.entry("th", List.of("through the quiet morning", "they thought about their future", "with both hands on the board", "the third path through the city")),
            Map.entry("er", List.of("better order for the server", "modern paper and amber driver", "matter of steady power and speed", "render every character clean")),
            Map.entry("in", List.of("signal in the main engine", "find the line inside the machine", "point of begin during spring", "train the mind for clean motion")),
            Map.entry("st", List.of("fast start on the custom stream", "master the steady rhythm and status", "listen to the system tone", "strong pace without lost focus")),
            Map.entry("re", List.of("restore the direct result", "record the recent progress", "render each character with precision", "return to the steady rhythm")),
            Map.entry("an", List.of("maintain a clean balance", "standard signal across the board", "stand and plan the next phase", "change the channel smoothly")),
            Map.entry("on", List.of("focus on the mechanical motion", "smooth action on every button", "stable condition during the run", "control the pacing section")),
            Map.entry("at", List.of("maintain form at high speed", "craft a clean typing pattern", "steady rate without errors", "format each character accurately")),
            Map.entry("he", List.of("look ahead to the next word", "the rhythm of the mechanical board", "where steady form creates speed", "breathe and maintain focus")),
            Map.entry("ed", List.of("rendered every character clean", "arrived at a steady cadence", "recorded high precision throughout", "tested form under continuous speed")),
            Map.entry("nd", List.of("sound of the mechanical flaps", "expand your keystroke flow", "find the line beyond the speed limit", "second run with clear precision")),
            Map.entry("or", List.of("steady vector on every word", "monitor the anchor frequency", "focus on the target sector", "record clean keystroke patterns")),
            Map.entry("r", List.of("render every letter cleanly", "driver of speed is precision", "transfer muscle memory smoothly", "record accurate keystrokes")),
            Map.entry("e", List.of("even cadence across the run", "experience steady acceleration", "clean execution on every element", "develop effortless speed")),
            Map.entry("t", List.of("target steady rhythmic output", "timing transit between keys", "terminal precision without stall", "track the moving caret smoothly")),
            Map.entry("s", List.of("steady system without friction", "split flap signal in motion", "stable stream of keystrokes", "scale your speed with control"))
    );

    private static final Map<String, String> LEVEL4_PASSAGES = Map.ofEntries(
            Map.entry("th", "Through deliberate focus and continuous rhythm, they thought about their technique, developing the muscle memory to transition through every difficult sequence without friction or hesitation."),
            Map.entry("er", "The modern terminal rendered every character in clear amber tones, providing the operator with greater feedback and precision as the mechanical speed increased without error."),
            Map.entry("in", "Inside the machine, a steady signal guided the incoming stream, enabling the mind to find rhythm during high-speed typing runs."),
            Map.entry("st", "Mastering keystroke consistency starts with steady pacing; when you eliminate pauses and maintain form, high speed naturally follows."),
            Map.entry("re", "To restore peak typing performance, record every error pattern and render each character with deliberate coordination until transitions become automatic."),
            Map.entry("an", "Balancing speed and accuracy demands a standard cadence; when you maintain smooth hand movement, rhythm translates directly into higher net speed."),
            Map.entry("on", "Continuous motion across the split flap keyboard requires focused attention on finger placement and minimal travel between key transitions."),
            Map.entry("at", "At high velocities, accurate pattern recognition allows the typist to format entire words in single fluid strokes without looking down."),
            Map.entry("he", "The mechanical feedback of the terminal reinforces proper finger coordination, allowing the typist to breathe easily and look ahead."),
            Map.entry("ed", "Having mastered the fundamental keys, the typist shifted attention toward endurance, maintaining flawless accuracy over extended test durations."),
            Map.entry("nd", "Beyond raw typing speed lies the craft of steady rhythm; every clean keystroke expands your capability and builds permanent muscle memory."),
            Map.entry("or", "Monitoring your progress across multiple sessions helps anchor correct technique, turning difficult combinations into effortless motions."),
            Map.entry("r", "Rapid finger coordination requires deliberate practice on recurring character sequences until every transition feels natural and immediate."),
            Map.entry("e", "Every keystroke should flow effortlessly into the next, establishing a steady tempo that prevents fatigue during extended typing sessions."),
            Map.entry("t", "Targeting accurate timing between keystrokes eliminates hesitation pauses, enabling smooth acceleration without sacrificing control."),
            Map.entry("s", "Sustained accuracy is the cornerstone of high speed; when you maintain control over every keypress, pace naturally scales upward.")
    );

    private static final List<String> ANCHOR_WORDS = List.of("focus", "clean", "rhythm", "pace", "board", "light", "wave", "pulse", "grid", "flow");

    public AdaptiveEngineService(UserSkillRepository userSkillRepository,
                                 AdaptivePracticeSessionRepository adaptivePracticeSessionRepository,
                                 UserWeaknessRepository userWeaknessRepository,
                                 UserRepository userRepository) {
        this.userSkillRepository = userSkillRepository;
        this.adaptivePracticeSessionRepository = adaptivePracticeSessionRepository;
        this.userWeaknessRepository = userWeaknessRepository;
        this.userRepository = userRepository;
    }

    /**
     * Generate the next prioritized practice plan using multi-factor prioritization and 70/20/10 mixing.
     */
    @Transactional
    public PracticePlanResponse generateNextPlan(UserPrincipal principal) {
        Long userId = principal.getId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        // 1. Spaced Reinforcement Check: Mastered skills due for maintenance review
        List<UserSkill> dueReviews = userSkillRepository.findDueReviewsByUserId(userId, Instant.now());
        UserSkill selectedSkill;
        boolean isSpacedReview = false;

        if (!dueReviews.isEmpty()) {
            selectedSkill = dueReviews.get(0);
            isSpacedReview = true;
        } else {
            // 2. Multi-Factor Prioritization among unmastered skills
            List<UserSkill> allSkills = userSkillRepository.findByUserIdOrderByMasteryScoreAsc(userId);
            List<UserWeakness> recentWeaknesses = userWeaknessRepository.findTestWeaknessesByUserId(userId);

            selectedSkill = selectTopPrioritySkill(user, allSkills, recentWeaknesses);
        }

        String target = selectedSkill.getTarget();
        String targetLower = target.toLowerCase();
        int level = selectedSkill.getLevel();

        String levelName = getLevelName(level);
        List<String> secondaryTargets = selectSecondaryTargets(selectedSkill, user.getId());

        // Compose 70/20/10 Practice Content
        String promptText = composePracticeContent(targetLower, secondaryTargets, level);

        double targetAccuracy = switch (level) {
            case 1 -> 97.5;
            case 2 -> 96.5;
            case 3 -> 95.5;
            default -> 94.5;
        };

        String reason;
        if (isSpacedReview) {
            reason = "Spaced Reinforcement: Target '" + target + "' was previously mastered. Running a maintenance review to verify retention.";
        } else if (selectedSkill.getMasteryScore() < 25.0) {
            reason = "Identified as a critical bottleneck (" + Math.round(selectedSkill.getMasteryScore()) + "% mastery). Focus on deliberate key coordination.";
        } else {
            reason = "Target '" + target + "' is " + selectedSkill.getStatus().toLowerCase().replace('_', ' ') +
                    " at " + levelName + ". Target accuracy is " + targetAccuracy + "%.";
        }

        int estimatedDuration = switch (level) {
            case 1 -> 35;
            case 2 -> 45;
            case 3 -> 60;
            default -> 75;
        };

        return new PracticePlanResponse(
                selectedSkill.getId(),
                selectedSkill.getTarget(),
                secondaryTargets,
                level,
                levelName,
                "adaptive_drill",
                promptText,
                targetAccuracy,
                selectedSkill.getMasteryScore(),
                reason,
                estimatedDuration,
                selectedSkill.getSkillCategory()
        );
    }

    /**
     * Get lightweight Current Focus data for Dashboard & Hero component.
     */
    @Transactional
    public CurrentFocusResponse getCurrentFocus(UserPrincipal principal) {
        PracticePlanResponse plan = generateNextPlan(principal);
        UserSkill skill = userSkillRepository.findById(plan.getSkillId())
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found"));

        return new CurrentFocusResponse(
                skill.getId(),
                skill.getTarget(),
                skill.getSkillCategory(),
                skill.getLevel(),
                plan.getLevelName(),
                skill.getMasteryScore(),
                skill.getStatus(),
                plan.getTargetAccuracy(),
                plan.getReason(),
                plan.getDurationEstimateSeconds(),
                plan.getSecondaryTargets(),
                "MASTERED".equals(skill.getStatus()),
                skill.getLastPracticedAt()
        );
    }

    /**
     * Evaluate practice drill results, update mastery score, escalate/regress difficulty, and schedule reviews.
     */
    @Transactional
    public PracticeEvaluationResponse evaluatePractice(SubmitPracticeEvaluationRequest request, UserPrincipal principal) {
        Long userId = principal.getId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        String target = request.getTarget().toUpperCase();
        UserSkill skill = userSkillRepository.findByUserIdAndTarget(userId, target)
                .orElseGet(() -> {
                    UserSkill newSkill = new UserSkill(user, target, "bigram", request.getDifficultyLevel(), 20.0, "PRACTICING");
                    return userSkillRepository.save(newSkill);
                });

        double prevMastery = skill.getMasteryScore();
        int prevLevel = skill.getLevel();
        double accuracy = request.getAccuracy();
        int levelChange = 0;
        String evaluationMessage;
        boolean wasMastered = "MASTERED".equals(skill.getStatus());

        // 1. Difficulty Escalation & Regression Rules
        if (accuracy >= 97.5) {
            skill.setConsecutiveSuccesses(skill.getConsecutiveSuccesses() + 1);
            skill.setConsecutiveFailures(0);
            double gain = Math.min(18.0, 8.0 + (accuracy - 95.0) * 1.5);
            skill.setMasteryScore(Math.min(100.0, prevMastery + gain));

            // Gradual escalation: 2 consecutive successful drills promote to next level
            if (skill.getConsecutiveSuccesses() >= 2 && prevLevel < 4) {
                skill.setLevel(prevLevel + 1);
                skill.setConsecutiveSuccesses(0);
                levelChange = +1;
                evaluationMessage = "High Precision (" + accuracy + "%)! Promoted to " + getLevelName(skill.getLevel()) + ".";
            } else {
                evaluationMessage = "Strong execution (" + accuracy + "%). Mastery increased by +" + Math.round(gain * 10.0) / 10.0 + "%.";
            }
        } else if (accuracy < 93.0) {
            skill.setConsecutiveFailures(skill.getConsecutiveFailures() + 1);
            skill.setConsecutiveSuccesses(0);
            double loss = Math.min(12.0, (93.0 - accuracy) * 1.2);
            skill.setMasteryScore(Math.max(0.0, prevMastery - loss));

            // Gradual regression: 2 consecutive failures recalibrate to previous level
            if (skill.getConsecutiveFailures() >= 2 && prevLevel > 1) {
                skill.setLevel(prevLevel - 1);
                skill.setConsecutiveFailures(0);
                levelChange = -1;
                evaluationMessage = "Accuracy (" + accuracy + "%) fell below target. Calibrated back to " + getLevelName(skill.getLevel()) + " to solidify fundamentals.";
            } else {
                evaluationMessage = "Accuracy fell short of threshold (" + accuracy + "%). Repeat drill to solidify muscle memory.";
            }

            // Reactivate previously mastered skill if performance drops significantly
            if (wasMastered && accuracy < 92.0) {
                skill.setMasteryScore(Math.min(70.0, Math.max(0.0, prevMastery - loss - 20.0)));
                skill.setStatus("IMPROVING");
                skill.setNextReviewAt(null);
                evaluationMessage = "Performance on mastered target '" + target + "' dropped (" + accuracy + "%). Reactivated for active practice rotation.";
            }
        } else {
            skill.setConsecutiveSuccesses(0);
            skill.setConsecutiveFailures(0);
            double gain = 3.5;
            skill.setMasteryScore(Math.min(100.0, prevMastery + gain));
            evaluationMessage = "Steady progress (" + accuracy + "%). Maintained " + getLevelName(prevLevel) + ".";
        }

        // 2. Mastery Tier Mapping
        double newMastery = Math.round(skill.getMasteryScore() * 10.0) / 10.0;
        skill.setMasteryScore(newMastery);
        skill.setLastAccuracy(accuracy);
        skill.setLastWpm(request.getWpm());
        skill.setTotalPracticeCount(skill.getTotalPracticeCount() + 1);
        skill.setLastPracticedAt(Instant.now());

        if (newMastery >= 90.0) {
            skill.setStatus("MASTERED");
            skill.setNextReviewAt(Instant.now().plus(4, ChronoUnit.DAYS)); // Schedule spaced review in 4 days
        } else if (newMastery >= 75.0) {
            skill.setStatus("NEAR_MASTERY");
        } else if (newMastery >= 50.0) {
            skill.setStatus("IMPROVING");
        } else if (newMastery >= 25.0) {
            skill.setStatus("PRACTICING");
        } else {
            skill.setStatus("DETECTED");
        }

        userSkillRepository.save(skill);

        // 3. Record Adaptive Practice Session Log
        AdaptivePracticeSession sessionLog = new AdaptivePracticeSession(
                user,
                skill,
                target,
                "ER, IN",
                skill.getLevel(),
                "adaptive_drill",
                request.getPromptText() != null ? request.getPromptText() : "Adaptive drill prompt",
                95.0,
                prevMastery,
                evaluationMessage
        );
        sessionLog.setActualAccuracy(accuracy);
        sessionLog.setActualWpm(request.getWpm());
        sessionLog.setDurationSeconds(request.getDurationSeconds());
        sessionLog.setNewMastery(newMastery);
        sessionLog.setLevelChange(levelChange);
        sessionLog.setCompletedAt(Instant.now());
        adaptivePracticeSessionRepository.save(sessionLog);

        String nextRec = "MASTERED".equals(skill.getStatus())
                ? "Target " + target + " is Mastered! Retest on a 30s benchmark test to measure full impact."
                : "Continue with next adaptive drill to advance toward mastery.";

        return new PracticeEvaluationResponse(
                sessionLog.getId(),
                target,
                prevMastery,
                newMastery,
                Math.round((newMastery - prevMastery) * 10.0) / 10.0,
                skill.getStatus(),
                prevLevel,
                skill.getLevel(),
                levelChange,
                evaluationMessage,
                nextRec,
                "MASTERED".equals(skill.getStatus())
        );
    }

    @Transactional(readOnly = true)
    public UserSkillProfileResponse getUserSkillProfile(UserPrincipal principal) {
        Long userId = principal.getId();
        List<UserSkill> allSkills = userSkillRepository.findByUserIdOrderByMasteryScoreAsc(userId);

        List<UserSkillResponse> mastered = new ArrayList<>();
        List<UserSkillResponse> nearMastery = new ArrayList<>();
        List<UserSkillResponse> improving = new ArrayList<>();
        List<UserSkillResponse> needsPractice = new ArrayList<>();

        double sumMastery = 0;
        for (UserSkill s : allSkills) {
            UserSkillResponse resp = mapToSkillResponse(s);
            sumMastery += s.getMasteryScore();

            switch (s.getStatus()) {
                case "MASTERED" -> mastered.add(resp);
                case "NEAR_MASTERY" -> nearMastery.add(resp);
                case "IMPROVING" -> improving.add(resp);
                default -> needsPractice.add(resp);
            }
        }

        double avgMastery = allSkills.isEmpty() ? 0.0 : Math.round((sumMastery / allSkills.size()) * 10.0) / 10.0;

        return new UserSkillProfileResponse(
                mastered,
                nearMastery,
                improving,
                needsPractice,
                allSkills.size(),
                avgMastery
        );
    }

    @Transactional(readOnly = true)
    public List<AdaptiveSessionSummaryResponse> getAdaptiveHistory(UserPrincipal principal) {
        Long userId = principal.getId();
        return adaptivePracticeSessionRepository.findTop20ByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(s -> new AdaptiveSessionSummaryResponse(
                        s.getId(),
                        s.getPrimaryTarget(),
                        s.getDifficultyLevel(),
                        s.getTargetAccuracy(),
                        s.getActualAccuracy(),
                        s.getActualWpm(),
                        s.getLevelChange(),
                        s.getPreviousMastery(),
                        s.getNewMastery(),
                        s.getExplanation(),
                        s.getCompletedAt()
                ))
                .collect(Collectors.toList());
    }

    // -------------------------------------------------------------
    // Helper Algorithms
    // -------------------------------------------------------------

    private UserSkill selectTopPrioritySkill(User user, List<UserSkill> allSkills, List<UserWeakness> recentWeaknesses) {
        // Map recent weaknesses to skill records if not yet tracked
        for (UserWeakness w : recentWeaknesses) {
            if (allSkills.stream().noneMatch(s -> s.getTarget().equalsIgnoreCase(w.getTarget()))) {
                UserSkill newSkill = new UserSkill(user, w.getTarget().toUpperCase(), w.getCategory(), 1, 15.0, "DETECTED");
                UserSkill saved = userSkillRepository.save(newSkill);
                allSkills.add(saved);
            }
        }

        if (allSkills.isEmpty()) {
            UserSkill defaultSkill = new UserSkill(user, "TH", "bigram", 1, 10.0, "DETECTED");
            return userSkillRepository.save(defaultSkill);
        }

        // Calculate Multi-Factor Priority Score for each skill
        UserSkill topSkill = null;
        double maxPriority = -1.0;

        for (UserSkill s : allSkills) {
            if ("MASTERED".equals(s.getStatus())) continue; // Skip active mastered unless spaced review

            double errorWeight = (100.0 - (s.getLastAccuracy() != null ? s.getLastAccuracy() : 80.0));
            double severityWeight = "DETECTED".equals(s.getStatus()) ? 80.0 : 50.0;
            double recencyWeight = calculateRecencyWeight(s.getLastPracticedAt());
            double gapWeight = Math.max(0.0, 100.0 - s.getMasteryScore());
            double exposureWeight = Math.min(100.0, s.getTotalPracticeCount() * 15.0);

            // Priority Score Formula
            double priority = (errorWeight * 0.35) + (severityWeight * 0.25) +
                    (recencyWeight * 0.15) + (gapWeight * 0.15) + (exposureWeight * 0.10);

            if (priority > maxPriority) {
                maxPriority = priority;
                topSkill = s;
            }
        }

        if (topSkill == null) {
            topSkill = allSkills.get(0);
        }

        return topSkill;
    }

    private double calculateRecencyWeight(Instant lastPracticed) {
        if (lastPracticed == null) return 100.0; // Never practiced -> highest recency priority
        long hours = ChronoUnit.HOURS.between(lastPracticed, Instant.now());
        return Math.min(100.0, hours * 3.0);
    }

    private List<String> selectSecondaryTargets(UserSkill primarySkill, Long userId) {
        List<UserSkill> otherSkills = userSkillRepository.findByUserIdOrderByMasteryScoreAsc(userId)
                .stream()
                .filter(s -> !s.getTarget().equalsIgnoreCase(primarySkill.getTarget()))
                .limit(2)
                .collect(Collectors.toList());

        if (otherSkills.isEmpty()) {
            return List.of("ER", "IN");
        }
        return otherSkills.stream().map(UserSkill::getTarget).collect(Collectors.toList());
    }

    private String composePracticeContent(String primaryTarget, List<String> secondaryTargets, int level) {
        if (level == 4) {
            return LEVEL4_PASSAGES.getOrDefault(primaryTarget, LEVEL4_PASSAGES.get("th"));
        }

        if (level == 3) {
            List<String> phrases = LEVEL3_PHRASES.getOrDefault(primaryTarget, LEVEL3_PHRASES.get("th"));
            return String.join(". ", phrases) + ".";
        }

        if (level == 2) {
            List<String> primaryWords = new ArrayList<>(LEVEL2_WORDS.getOrDefault(primaryTarget, LEVEL2_WORDS.get("th")));
            Collections.shuffle(primaryWords);

            String secTarget = secondaryTargets.isEmpty() ? "er" : secondaryTargets.get(0).toLowerCase();
            List<String> secWords = new ArrayList<>(LEVEL2_WORDS.getOrDefault(secTarget, LEVEL2_WORDS.get("er")));
            Collections.shuffle(secWords);

            List<String> anchors = new ArrayList<>(ANCHOR_WORDS);
            Collections.shuffle(anchors);

            // 70% primary (7 words), 20% secondary (2 words), 10% anchor (1 word)
            List<String> combined = new ArrayList<>();
            combined.addAll(primaryWords.subList(0, Math.min(7, primaryWords.size())));
            combined.addAll(secWords.subList(0, Math.min(2, secWords.size())));
            combined.addAll(anchors.subList(0, Math.min(1, anchors.size())));
            Collections.shuffle(combined);

            return String.join(" ", combined);
        }

        // Level 1: Basic Patterns
        List<String> patterns = new ArrayList<>(LEVEL1_PATTERNS.getOrDefault(primaryTarget, LEVEL1_PATTERNS.get("th")));
        Collections.shuffle(patterns);
        return String.join(" ", patterns.subList(0, Math.min(8, patterns.size())));
    }

    private String getLevelName(int level) {
        return switch (level) {
            case 1 -> "Level 1: Basic Patterns";
            case 2 -> "Level 2: Common Vocabulary";
            case 3 -> "Level 3: Fluid Phrases";
            default -> "Level 4: Natural Passages";
        };
    }

    private UserSkillResponse mapToSkillResponse(UserSkill skill) {
        return new UserSkillResponse(
                skill.getId(),
                skill.getTarget(),
                skill.getSkillCategory(),
                skill.getLevel(),
                skill.getMasteryScore(),
                skill.getStatus(),
                skill.getLastAccuracy(),
                skill.getLastWpm(),
                skill.getTotalPracticeCount(),
                skill.getLastPracticedAt(),
                skill.getNextReviewAt()
        );
    }
}
