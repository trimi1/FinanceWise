package be.helmo.api.dto;

import java.time.LocalDateTime;

public record ExpenseDTO(int id, String name, double amount, String currency, LocalDateTime date, CategoryDTO category, GoalsDTO goal, Integer idUser) {

}
