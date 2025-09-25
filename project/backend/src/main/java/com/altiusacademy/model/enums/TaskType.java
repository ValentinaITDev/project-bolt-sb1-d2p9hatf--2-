package com.altiusacademy.model.enums;

public enum TaskType {
    MULTIPLE_CHOICE("multiple_choice"),
    TRUE_FALSE("true_false"),
    FILL_BLANK("fill_blank"),
    MATH("math"),
    VIDEO("video"),
    PDF("pdf"),
    IMAGE("image");

    private final String value;

    TaskType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}