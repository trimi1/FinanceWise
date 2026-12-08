package be.helmo.api.dto;

import java.time.LocalDateTime;

public record LogDTO(UserDTO user, String action, LocalDateTime date, String level) {
}

