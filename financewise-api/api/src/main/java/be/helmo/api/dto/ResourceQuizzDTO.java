package be.helmo.api.dto;

import java.util.List;

public record ResourceQuizzDTO(String question, List<QuizzAnswerDTO> answers) {
}
