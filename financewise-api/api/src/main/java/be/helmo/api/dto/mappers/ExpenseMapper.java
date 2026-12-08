package be.helmo.api.dto.mappers;

import be.helmo.api.dto.CategoryDTO;
import be.helmo.api.dto.ExpenseDTO;
import be.helmo.api.dto.GoalsDTO;
import be.helmo.api.infrastructure.model.Expense;

import java.util.List;
import java.util.stream.Collectors;

public class ExpenseMapper {
    public static ExpenseDTO toDTO(Expense expense) {
        CategoryDTO categorieDTO = expense.getCategory() == null ? null : new CategoryDTO(expense.getCategory().getId(), expense.getCategory().getName(), expense.getCategory().getMaximumAmount(), expense.getCategory().getCurrency().getName());
        GoalsDTO goalsDTO = expense.getGoal() == null ? null : new GoalsDTO(expense.getGoal().getId(), expense.getGoal().getName(), expense.getGoal().getAmount(), expense.getCurrency().getName(), expense.getGoal().getDeadline(), expense.getGoal().getRecommendation());
        return new ExpenseDTO(expense.getId(), expense.getName(), expense.getAmount(), expense.getCurrency().getName(), expense.getDate(), categorieDTO, goalsDTO, expense.getUser().getId());
    }

    public static List<ExpenseDTO> toDTOList(List<Expense> depens) {
        return depens.stream()
                .map(ExpenseMapper::toDTO)
                .collect(Collectors.toList());
    }
}
