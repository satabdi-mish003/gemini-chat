package com.ai.gemini_chat;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class QnAService {
//Acccess to APIKey and url[gemini]
    @Value("${gemini.api.url}")
    private String geminiApiUrl;
    @Value("${gemini.api.key}")
    private String geminiApiKey;

    private final WebClient webClient;

    public QnAService(WebClient.Builder webClient) {
        this.webClient = webClient.build();
    }
    public String getAnswer(String question) {
        //Construct the request payload
        Map<String, Object> requestbody = Map.of("contents", new Object[]{
                Map.of("parts", new Object[]{
                        Map.of("text", question)
                })
        });


        //Make the API call
        String response =webClient.post().uri(geminiApiUrl+geminiApiKey)
                .header("Content-Type","application/json")
                .header("X-goog-api-key", geminiApiKey)
                .bodyValue(requestbody)
                .retrieve()
                .bodyToMono(String.class)
                .block();


        //return response
        return response;
    }
}
