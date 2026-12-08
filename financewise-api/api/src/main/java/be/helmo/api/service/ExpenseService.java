package be.helmo.api.service;

import be.helmo.api.dto.ExpenseDTO;
import be.helmo.api.dto.mappers.ExpenseMapper;
import be.helmo.api.errors.*;
import be.helmo.api.infrastructure.model.*;
import be.helmo.api.infrastructure.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Service class for managing expense resources.
 */
@Service
public class ExpenseService {

    @Autowired
    private IExpenseRepository depenseRepository;
    @Autowired
    private IUserRepository userRepository;
    @Autowired
    private ICurrencyRepository deviseRepository;
    @Autowired
    private ICategoryRepository categoryRepository;
    @Autowired
    private IGoalsRepository goalsRepository;
    @Autowired
    private AppLogger appLogger;

    public ExpenseService() {
    }

    public List<ExpenseDTO> getExpensesByUserIdAndCategories(int userId, String categoryFields) {
        List<ExpenseDTO> expenses = new ArrayList<>();
        String[] categoriesArray = categoryFields.split(",");
        for (String category : categoriesArray) {
            expenses.addAll(
                ExpenseMapper.toDTOList(depenseRepository.findByUser_IdAndCategory_Name(userId, category))
                        .stream()
                        .sorted(Comparator.comparing(ExpenseDTO::date).reversed())
                        .toList());
        }
        return expenses;
    }

    public List<ExpenseDTO> getExpensesByUserFullNameAndCategories(String categories, String lastName, String firstName) throws UserNotFoundException {
        List<ExpenseDTO> expenses = new ArrayList<>();
        String[] categoriesArray = categories.split(",");
        if(lastName != null && firstName != null) {
            User user = userRepository.findByLastNameAndFirstName(lastName, firstName).orElseThrow(() -> new UserNotFoundException("Utilisateur non trouvé : " + lastName + " " + firstName));
            for (String category : categoriesArray) {
                expenses.addAll(ExpenseMapper.toDTOList(depenseRepository.findByUser_IdAndCategory_Name(user.getId(), category)));
            }
        }
        return expenses;
    }

    public List<ExpenseDTO> getExpensesForCategories(String categories) {
        List<ExpenseDTO> expenses = new ArrayList<>();
        String[] categoriesArray = categories.split(",");
        for (String category : categoriesArray) {
            expenses.addAll(ExpenseMapper.toDTOList(depenseRepository.findByCategory_Name(category)));
        }
        return expenses;
    }

    public List<Expense> getExpensesByUserId(int id) {
        return depenseRepository.findByUser_Id(id)
                .stream()
                .sorted(Comparator.comparing(Expense::getDate).reversed())
                .toList();
    }

    public ExpenseDTO addExpense(int userId, int impactedUserId, ExpenseDTO expense) throws UserNotFoundException, CurrencyNotFoundException, CategoryNotFoundException, GoalsNotFoundException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + userId));
        User impactedUser = userRepository.findById(impactedUserId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + impactedUserId));
        appLogger.trace(user, "[ExpenseService] Début de l'ajout d'une dépense pour l'utilisateur : " + impactedUser.getFullname()
                + ". Demandé par : " + user.getFullname());
        Currency currency = deviseRepository.findByName(expense.currency()).orElseThrow(() -> new CurrencyNotFoundException("Devise introuvable : " + expense.currency()));
        Category category = expense.category() == null ? null : categoryRepository.findById(expense.category().id()).orElseThrow(() -> new CategoryNotFoundException("Catégorie introuvable : " + expense.category().id()));
        Goal goal = expense.goal() == null ? null : goalsRepository.findById(expense.goal().id()).orElseThrow(() -> new GoalsNotFoundException("Objectif introuvable : " + expense.goal().id()));
        Expense addedExpense = depenseRepository.save(new Expense(expense.name(), expense.amount(), currency, expense.date(), category, goal, user));
        appLogger.trace(user, "[ExpenseService] Fin de l'ajout d'une dépense pour " + impactedUser.getFullname());
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a ajouté une dépense pour " + impactedUser.getFullname());
        return ExpenseMapper.toDTO(addedExpense);
    }

    public ExpenseDTO updateExpense(int userId, int impactedUserId, int expenseId, ExpenseDTO expense) throws PutRequestFailedException, UserNotFoundException, ExpenseNotFoundException, CurrencyNotFoundException, CategoryNotFoundException, GoalsNotFoundException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + userId));
        User impactedUser = userRepository.findById(impactedUserId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + impactedUserId));
        appLogger.trace(user, "[ExpenseService] Début de la mise à jour d'une dépense pour l'utilisateur : " + impactedUser.getFullname()
                + ". Demandé par : " + user.getFullname());
        Expense expenseToUpdate = depenseRepository.findById(expenseId).orElseThrow(() -> new ExpenseNotFoundException("Dépense introuvable : ID " + expense.id()));
        expenseToUpdate.setName(expense.name());
        expenseToUpdate.setAmount(expense.amount());
        expenseToUpdate.setDate(expense.date());
        Currency newCurrency = deviseRepository.findByName(expense.currency()).orElseThrow(() -> new CurrencyNotFoundException("Devise introuvable : " + expense.currency()));
        expenseToUpdate.setCurrency(newCurrency);
        Category newCategory = expense.category() == null ? null : categoryRepository.findById(expense.category().id()).orElseThrow(() -> new CategoryNotFoundException("Catégorie introuvable : " + expense.category().id()));
        expenseToUpdate.setCategory(newCategory);
        Goal newGoal = expense.goal() == null ? null : goalsRepository.findById(expense.goal().id()).orElseThrow(() -> new GoalsNotFoundException("Objectif introuvable : " + expense.goal().id()));
        expenseToUpdate.setGoal(newGoal);
        Expense updatedExpense = depenseRepository.save(expenseToUpdate);
        appLogger.trace(user, "[ExpenseService] Fin de la modification d'une dépense pour " + impactedUser.getFullname());
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a modifié une dépense pour " + impactedUser.getFullname());
        return ExpenseMapper.toDTO(updatedExpense);
    }

    public ExpenseDTO deleteExpense(int userId, int impactedUserId, int expenseId) throws UserNotFoundException, ExpenseNotFoundException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + userId));
        User impactedUser = userRepository.findById(impactedUserId).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable avec l'ID : " + impactedUserId));
        appLogger.trace(user, "[ExpenseService] Début de la suppression d'une dépense pour l'utilisateur : " + impactedUser.getFullname()
                + ". Demandé par : " + user.getFullname());
        Expense expense = depenseRepository.findById(expenseId).orElseThrow(() -> new ExpenseNotFoundException("Dépense introuvable avec l'ID : " + expenseId));
        depenseRepository.delete(expense);
        appLogger.trace(user, "[ExpenseService] Fin de la suppression d'une dépense pour " + impactedUser.getFullname());
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a supprimé une dépense pour " + impactedUser.getFullname());
        return ExpenseMapper.toDTO(expense);
    }
}
