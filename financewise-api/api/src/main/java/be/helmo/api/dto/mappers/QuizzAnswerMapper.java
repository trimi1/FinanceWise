package be.helmo.api.dto.mappers;

import be.helmo.api.dto.QuizzAnswerDTO;
import be.helmo.api.infrastructure.model.QuizzAnswer;

import java.util.List;
import java.util.stream.Collectors;

public class QuizzAnswerMapper {

    public static QuizzAnswerDTO toDTO(QuizzAnswer answer) {
        return new QuizzAnswerDTO(answer.getSentence(), answer.getIsCorrect());
    }

    public static List<QuizzAnswerDTO> toDTOList(List<QuizzAnswer> answers) {
        return answers.stream()
                .map(QuizzAnswerMapper::toDTO)
                .collect(Collectors.toList());
    }
}
