package be.helmo.api.errors;

public class GoalsNotSavedException extends Exception {
    public GoalsNotSavedException(String message) {
        super(message);
    }
}
