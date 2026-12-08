package be.helmo.api.dto;

public record FriendsLinkDTO(FriendsDTO user, PermissionDTO permissionFriend, String permissionReverse) {
}
