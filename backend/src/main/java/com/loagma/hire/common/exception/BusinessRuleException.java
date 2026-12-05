package com.loagma.hire.common.exception;

/** Raised when a request conflicts with an application/business rule. */
public class BusinessRuleException extends RuntimeException {
    public BusinessRuleException(String message) {
        super(message);
    }
}
