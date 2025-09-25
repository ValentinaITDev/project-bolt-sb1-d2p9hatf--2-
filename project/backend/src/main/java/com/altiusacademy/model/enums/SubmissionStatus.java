package com.altiusacademy.model.enums;

public enum SubmissionStatus {
    PENDING("pending"),
    SUBMITTED("submitted"),
    GRADED("graded"),
    LATE("late");

    private final String value;

    SubmissionStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}