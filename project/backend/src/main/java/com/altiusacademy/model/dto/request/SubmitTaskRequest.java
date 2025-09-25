package com.altiusacademy.model.dto.request;

import jakarta.validation.constraints.NotBlank;

public class SubmitTaskRequest {

    @NotBlank(message = "Answer is required")
    private String answer;

    // Constructors
    public SubmitTaskRequest() {}

    public SubmitTaskRequest(String answer) {
        this.answer = answer;
    }

    // Getters and Setters
    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }
}