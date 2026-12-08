package be.helmo.api.errors;

public class QuizzNotFoundException extends Exception {
    public QuizzNotFoundException(String message) {
        super(message);
    }
}
