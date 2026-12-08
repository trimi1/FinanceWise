package be.helmo.api.dto.mappers;

import be.helmo.api.dto.QuizzDTO;
import be.helmo.api.infrastructure.model.Quizz;

import java.util.List;
import java.util.stream.Collectors;

public class QuizzMapper {
    public static QuizzDTO toDTO(Quizz quizz) {
        return new QuizzDTO(quizz.getId(),quizz.getTitle(), ResourceQuizzMapper.toDTOList(quizz.getRessourcesQuizz()));
    }

    public static List<QuizzDTO> toDTOList(List<Quizz> quizz) {
        return quizz.stream()
                .map(QuizzMapper::toDTO)
                .collect(Collectors.toList());
    }
}
