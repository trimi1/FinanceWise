package be.helmo.api.dto;

import java.util.List;

public record QuizzDTO(int id, String title, List<ResourceQuizzDTO> resources) {
}
