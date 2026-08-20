package com.flapboard.ai.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

import java.time.Duration;

@Configuration
public class AiConfig {

    @Value("${app.ai.api-key:${LLM_API_KEY:}}")
    private String apiKey;

    @Value("${app.ai.model:${LLM_MODEL:gemini-2.5-flash}}")
    private String model;

    @Value("${app.ai.endpoint:${LLM_API_ENDPOINT:https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent}}")
    private String endpoint;

    @Value("${app.ai.enabled:true}")
    private boolean enabled;

    @Bean
    public RestClient aiRestClient() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(6));
        factory.setReadTimeout(Duration.ofSeconds(10));

        return RestClient.builder()
                .requestFactory(factory)
                .build();
    }

    public String getApiKey() {
        return apiKey;
    }

    public String getModel() {
        return model;
    }

    public String getEndpoint() {
        return endpoint;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public boolean hasApiKey() {
        return apiKey != null && !apiKey.trim().isEmpty();
    }
}
