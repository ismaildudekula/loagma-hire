package com.loagma.hire.common.exception;

/** Raised when a syntactically valid request contains an invalid query or parameter value. */
public class InvalidRequestException extends RuntimeException {
    public InvalidRequestException(String message) {
        super(message);
    }
}
