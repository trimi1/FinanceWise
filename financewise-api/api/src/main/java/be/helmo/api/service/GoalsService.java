package be.helmo.api.service;

import be.helmo.api.dto.GoalsDTO;
import be.helmo.api.dto.mappers.GoalsMapper;
import be.helmo.api.errors.*;
import be.helmo.api.infrastructure.model.Currency;
import be.helmo.api.infrastructure.model.Expense;
import be.helmo.api.infrastructure.model.Goal;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.ICurrencyRepository;
import be.helmo.api.infrastructure.repository.IExpenseRepository;
import be.helmo.api.infrastructure.repository.IGoalsRepository;
import be.helmo.api.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class for managing goal resources.
 */
@Service
public class GoalsService {

    @Autowired
    private IGoalsRepository goalsRepository;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private ICurrencyRepository iCurrencyRepository;

    @Autowired
    private AppLogger appLogger;

    @Autowired
    private IExpenseRepository expenseRepository;

    public GoalsService() {
    }

    /**
     * Get all goals of a user
     * @param idUser user id
     * @return the list of goals from a user
     */
    public List<GoalsDTO> getGoalsByUserId(int idUser) {
        List<Goal> goals = goalsRepository.findObjectifsByUser_Id(idUser);
        return GoalsMapper.toDTOList(goals);
    }

    /**
     * Add goal to a user
     * @param userId user id
     * @param goal goal to add
     * @return the added goal
     * @throws UserNotFoundException if the user is not found
     * @throws CurrencyNotFoundException if the currency is not found
     * @throws GoalsNotSavedException if the goal is not saved
     */
    public GoalsDTO addGoal(int userId, GoalsDTO goal) throws UserNotFoundException, CurrencyNotFoundException, GoalsNotSavedException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("[GoalsService] Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "[GoalService] Début de l'ajout d'un objectif");
        if (goalsRepository.findByNameAndUser_Id(goal.name(), userId).isPresent()){
            throw new GoalsNotSavedException("[GoalsService] Objectif déjà existant : " + goal.name());
        }
        Currency currency = iCurrencyRepository.findByName(goal.currency()).orElseThrow(() -> new CurrencyNotFoundException("[GoalsService] Devise non trouvée : " + goal.currency()));
        Goal createdGoal = goalsRepository.save(new Goal(goal.name(), goal.amount(), goal.deadline(), currency, goal.recommendation(), user));
        appLogger.trace(user, "[GoalService] Fin de l'ajout d'un objectif");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a ajouté un objectif");
        return GoalsMapper.toDTO(createdGoal);
    }

    /**
     * Update goal from a user
     * @param userId user id
     * @param goalId goal id
     * @param goal goal to update
     * @return the updated goal
     * @throws UserNotFoundException if the user is not found
     * @throws GoalsNotFoundException if the goal is not found
     * @throws CurrencyNotFoundException if the currency is not found
     * @throws GoalsNotUpdatedException if the goal is not updated
     */
    public GoalsDTO updateGoal(int userId, int goalId, GoalsDTO goal) throws UserNotFoundException, GoalsNotFoundException, CurrencyNotFoundException, GoalsNotUpdatedException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("[GoalsService] Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "[GoalService] Début de la modification d'un objectif");
        Goal defaultGoal = goalsRepository.findById(goalId).orElseThrow(() -> new GoalsNotFoundException("Goal not found"));
        Optional<Goal> existingGoal = goalsRepository.findByNameAndUser_Id(goal.name(), userId);
        if (existingGoal.isPresent() && existingGoal.get().getId() != goalId) {
            throw new GoalsNotUpdatedException("[GoalsService] Objectif déjà existant : " + goal.name());
        }
        defaultGoal.setAmount(goal.amount());
        defaultGoal.setDeadline(goal.deadline());
        Currency newCurrency = iCurrencyRepository.findByName(goal.currency()).orElseThrow(() -> new CurrencyNotFoundException("[GoalsService] Devise non trouvée : " + goal.currency()));
        defaultGoal.setCurrency(newCurrency);
        defaultGoal.setRecommendation(goal.recommendation());
        defaultGoal.setName(goal.name());
        Goal savedGoal = goalsRepository.save(defaultGoal);
        appLogger.trace(user, "[GoalService] Fin de la modification d'un objectif");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a modifié un objectif");
        return GoalsMapper.toDTO(savedGoal);
    }

    /**
     * Delete goal from a user
     * @param userId user id
     * @param goalId goal id
     * @return the deleted goal
     * @throws UserNotFoundException if the user is not found
     * @throws GoalsNotFoundException if the goal is not found
     */
    public GoalsDTO deleteGoal(int userId, int goalId) throws UserNotFoundException, GoalsNotFoundException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("[GoalsService] Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "[GoalService] Début de la suppression de l'objectif");
        Goal defaultGoal = goalsRepository.findById(goalId).orElseThrow(() -> new GoalsNotFoundException("[GoalsService] Objectif non trouvé"));
        List<Expense> expenses = expenseRepository.findByGoal_Id(goalId);
        for(Expense expense : expenses) {
            expense.setGoal(null);
            expenseRepository.save(expense);
        }
        goalsRepository.delete(defaultGoal);
        appLogger.trace(user, "[GoalService] Fin de la suppression de l'objectif");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a supprimé un objectif");
        return GoalsMapper.toDTO(defaultGoal);
    }
}
