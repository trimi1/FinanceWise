package be.helmo.api.dto;

import java.time.LocalDateTime;

public record GoalsDTO(int id, String name, double amount, String currency, LocalDateTime deadline, String recommendation) {
}
