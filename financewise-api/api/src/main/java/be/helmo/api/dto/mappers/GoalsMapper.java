package be.helmo.api.dto.mappers;

import be.helmo.api.dto.GoalsDTO;
import be.helmo.api.infrastructure.model.Goal;

import java.util.List;
import java.util.stream.Collectors;

public class GoalsMapper {

    public static GoalsDTO toDTO(Goal goals) {
        return new GoalsDTO(
            goals.getId(),
            goals.getName(),
            goals.getAmount(),
            goals.getCurrency().getName(),
            goals.getDeadline(),
            goals.getRecommendation()
        );
    }

    public static List<GoalsDTO> toDTOList(List<Goal> goals) {
        return goals.stream()
                .map(GoalsMapper::toDTO)
                .collect(Collectors.toList());
    }
}
