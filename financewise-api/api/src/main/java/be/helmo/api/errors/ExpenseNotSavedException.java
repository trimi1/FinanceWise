package be.helmo.api.errors;

public class ExpenseNotSavedException extends Exception {
    public ExpenseNotSavedException(String message) {
        super(message);
    }
}
