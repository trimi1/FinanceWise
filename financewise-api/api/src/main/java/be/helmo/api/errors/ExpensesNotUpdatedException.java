package be.helmo.api.errors;

public class ExpensesNotUpdatedException extends Exception {
    public ExpensesNotUpdatedException(String message) {
        super(message);
    }
}
