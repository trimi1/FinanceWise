package be.helmo.api.errors;

public class LevelNotFoundException extends Exception {
    public LevelNotFoundException(String message) {
        super(message);
    }
}
