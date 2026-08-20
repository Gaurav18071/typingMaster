package com.flapboard.ai.client;

import com.flapboard.ai.dto.AiAnalysisRequest;
import com.flapboard.ai.dto.AiCoachResponse;

import java.util.Optional;

public interface LlmClient {

    Optional<AiCoachResponse> analyzeTypingPerformance(AiAnalysisRequest request);

    boolean isAvailable();
}
