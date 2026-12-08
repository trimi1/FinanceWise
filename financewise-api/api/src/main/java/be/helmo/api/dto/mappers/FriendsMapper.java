package be.helmo.api.dto.mappers;

import be.helmo.api.dto.FriendsDTO;
import be.helmo.api.dto.PermissionDTO;
import be.helmo.api.dto.UserDTO;
import be.helmo.api.infrastructure.model.HasFriends;

import java.util.ArrayList;
import java.util.List;

public class FriendsMapper {
    public static FriendsDTO toDto(HasFriends friends) {
        UserDTO userDTO = new UserDTO(friends.getUserFriend().getId(),friends.getUserFriend().getLastName(), friends.getUserFriend().getFirstName(), friends.getUserFriend().getEmail(), friends.getUserFriend().getCode());
        PermissionDTO permissionDTO = new PermissionDTO(friends.getPermission().getId(), friends.getPermission().getName(), friends.getPermission().getDescription());
        return new FriendsDTO(userDTO, permissionDTO);
    }

    public static List<FriendsDTO> toDTOList(List<HasFriends> friends) {
        List<FriendsDTO> friendsDTOList = new ArrayList<>();
        for (HasFriends friend : friends) {
            friendsDTOList.add(toDto(friend));
        }
        return friendsDTOList;
    }
}
