package be.helmo.api.errors.PermissionsException;

public class PermissionNotFoundException extends Exception {
    public PermissionNotFoundException(String message) {
        super(message);
    }
}
