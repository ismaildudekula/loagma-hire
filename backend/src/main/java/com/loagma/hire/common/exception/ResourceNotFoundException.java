package com.loagma.hire.common.exception;

/** Raised when a requested database resource does not exist. */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
