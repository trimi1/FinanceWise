package be.helmo.api.errors.friendsException;

public class FriendsNotFoundException extends Exception {
    public FriendsNotFoundException(String message) {
        super(message);
    }
}