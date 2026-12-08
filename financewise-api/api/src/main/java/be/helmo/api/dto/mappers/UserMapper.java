package be.helmo.api.dto.mappers;

import be.helmo.api.dto.UserDTO;
import be.helmo.api.infrastructure.model.User;

public class UserMapper {
    public static UserDTO toDTO(User user) {
        return new UserDTO(user.getId(), user.getLastName(), user.getFirstName(), user.getEmail(), user.getCode());
    }
}
