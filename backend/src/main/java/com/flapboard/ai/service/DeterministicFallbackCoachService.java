package com.flapboard.ai.service;

import com.flapboard.ai.dto.AiAnalysisRequest;
import com.flapboard.ai.dto.AiCoachResponse;
import com.flapboard.ai.dto.RecommendationItemDto;
import com.flapboard.ai.dto.WeaknessItemDto;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class DeterministicFallbackCoachService {

    public AiCoachResponse generateFallbackCoaching(AiAnalysisRequest req) {
        int wpm = req.getWpm() != null ? req.getWpm() : 0;
        int rawWpm = req.getRawWpm() != null ? req.getRawWpm() : wpm;
        double accuracy = req.getAccuracy() != null ? req.getAccuracy() : 0.0;
        int backspaces = req.getBackspaceCount() != null ? req.getBackspaceCount() : 0;
        int incorrectChars = req.getIncorrectCharacters() != null ? req.getIncorrectCharacters() : 0;

        List<String> strengths = new ArrayList<>();
        List<WeaknessItemDto> weaknesses = new ArrayList<>();
        List<RecommendationItemDto> recommendations = new ArrayList<>();
        List<String> practiceFocus = new ArrayList<>();

        // 1. Evaluate Strengths
        if (accuracy >= 97.0) {
            strengths.add("Exceptional keystroke accuracy (" + String.format(Locale.US, "%.1f", accuracy) + "%) with minimal errant keystrokes.");
        } else if (accuracy >= 93.0) {
            strengths.add("Reliable baseline accuracy (" + String.format(Locale.US, "%.1f", accuracy) + "%) supporting consistent cadence.");
        }

        if (wpm >= 70) {
            strengths.add("High speed velocity maintaining " + wpm + " WPM.");
        } else if (wpm >= 45) {
            strengths.add("Solid rhythmic pace across standard word transitions.");
        }

        if (rawWpm - wpm <= 3 && backspaces <= 4) {
            strengths.add("Clean keystroke discipline with minimal backspace friction (" + backspaces + " corrections).");
        }

        if (strengths.isEmpty()) {
            strengths.add("Completed full session test duration to establish performance baseline.");
        }

        // 2. Evaluate Weaknesses & Muscle Memory Bottlenecks
        int speedGap = rawWpm - wpm;
        if (speedGap >= 8 || backspaces >= 12) {
            weaknesses.add(new WeaknessItemDto(
                    "Backspace Correction Stall",
                    speedGap + " WPM lost between raw velocity (" + rawWpm + " WPM) and net speed due to " + backspaces + " backspaces.",
                    "HIGH"
            ));
            recommendations.add(new RecommendationItemDto(
                    "RHYTHM",
                    "Do not rush into burst-and-stall correction cycles. Decelerate by 5 WPM to eliminate backspace triggers.",
                    "Pacing Smoothing"
            ));
            practiceFocus.add("Rhythm cadence & anti-backspace discipline");
        }

        if (accuracy < 94.0) {
            weaknesses.add(new WeaknessItemDto(
                    "Sub-optimal Keystroke Precision",
                    incorrectChars + " incorrect characters recorded, pulling overall accuracy down to " + String.format(Locale.US, "%.1f", accuracy) + "%.",
                    "HIGH"
            ));
            recommendations.add(new RecommendationItemDto(
                    "ACCURACY",
                    "Prioritize zero-error rhythm. Focus on deliberate finger travel over instantaneous speed.",
                    "Home row & Reach Keys"
            ));
            practiceFocus.add("Accuracy stabilization");
        }

        if (req.getWeakCharacters() != null && !req.getWeakCharacters().isEmpty()) {
            String chars = String.join(", ", req.getWeakCharacters());
            weaknesses.add(new WeaknessItemDto(
                    "Key Transition Hesitation",
                    "Recurring errors recorded on key clusters: " + chars + ".",
                    "MEDIUM"
            ));
            recommendations.add(new RecommendationItemDto(
                    "KEY_PATTERN",
                    "Execute targeted repetition drills focusing on [" + chars + "] muscle memory paths.",
                    chars
            ));
            practiceFocus.add("Keys: " + chars);
        }

        if (weaknesses.isEmpty()) {
            weaknesses.add(new WeaknessItemDto(
                    "Speed Ceiling Expansion",
                    "No critical structural errors found. Main bottleneck is finger burst acceleration.",
                    "LOW"
            ));
            recommendations.add(new RecommendationItemDto(
                    "SPEED",
                    "Push velocity boundaries on familiar short-word sequences while maintaining >=96% precision.",
                    "High-Frequency Bigrams"
            ));
            practiceFocus.add("Velocity expansion");
        }

        // 3. Recommended Difficulty & Next Goal
        String recommendedDifficulty;
        if (accuracy >= 97.0 && wpm >= 65) {
            recommendedDifficulty = "HARD";
        } else if (accuracy >= 92.0) {
            recommendedDifficulty = "MEDIUM";
        } else {
            recommendedDifficulty = "EASY";
        }

        String summary;
        if (accuracy >= 96.0 && speedGap <= 4) {
            summary = String.format(Locale.US, "Excellent execution at %d WPM with %.1f%% accuracy. Muscle memory transitions are clean with minimal correction drag.", wpm, accuracy);
        } else if (speedGap >= 8) {
            summary = String.format(Locale.US, "You produced %d raw WPM, but %d backspaces created latency penalties reducing net velocity to %d WPM.", rawWpm, backspaces, wpm);
        } else {
            summary = String.format(Locale.US, "Recorded %d WPM with %.1f%% accuracy. Focus on steady keystroke cadence to prevent error clusters.", wpm, accuracy);
        }

        String nextGoal;
        if (accuracy < 95.0) {
            nextGoal = String.format(Locale.US, "Target >=96.0%% accuracy on your next session by smoothing finger transitions.");
        } else {
            nextGoal = String.format(Locale.US, "Aim for %d+ WPM while sustaining %.1f%% accuracy on your next test.", Math.max(wpm + 3, 40), accuracy);
        }

        return new AiCoachResponse(
                summary,
                strengths,
                weaknesses,
                recommendations,
                recommendedDifficulty,
                practiceFocus,
                nextGoal,
                "DETERMINISTIC_FALLBACK"
        );
    }
}
