package be.helmo.api.dto.mappers;

import be.helmo.api.dto.ResourceQuizzDTO;
import be.helmo.api.infrastructure.model.RessourceQuizz;

import java.util.List;
import java.util.stream.Collectors;

public class ResourceQuizzMapper {

    public static ResourceQuizzDTO toDTO(RessourceQuizz resource) {
        return new ResourceQuizzDTO(resource.getQuestion(), QuizzAnswerMapper.toDTOList(resource.getAnswers()));
    }

    public static List<ResourceQuizzDTO> toDTOList(List<RessourceQuizz> resources) {
        return resources.stream()
                .map(ResourceQuizzMapper::toDTO)
                .collect(Collectors.toList());
    }
}
