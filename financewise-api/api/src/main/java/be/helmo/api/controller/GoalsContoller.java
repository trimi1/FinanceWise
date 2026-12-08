package be.helmo.api.controller;

import be.helmo.api.dto.GoalsDTO;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.GoalsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class GoalsContoller {
    
    private final GoalsService goalService;

    private final AppLogger appLogger;
    
    @Autowired
    public GoalsContoller(GoalsService goalService, AppLogger appLogger) {
        this.goalService = goalService;
        this.appLogger = appLogger;
    }

    /**
     * Get all goals from a user.
     * @param userId user id.
     * @return the list of goals from a user.
     */
    @GetMapping("/financewise/users/{userId}/goals")
    public ResponseEntity<List<GoalsDTO>> getGoalsByUser(@PathVariable int userId) {
        return ResponseEntity.ok(goalService.getGoalsByUserId(userId));
    }

    /**
     * Add goal to a user
     * @param userId user id
     * @param goal goal to add
     * @return the added goal
     */
    @PostMapping("/financewise/users/{userId}/goals")
    public ResponseEntity<GoalsDTO> addGoals(@PathVariable int userId, @RequestBody GoalsDTO goal) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(goalService.addGoal(userId, goal));
        } catch (Exception e) {
            appLogger.error(null, "[GoalsService] Erreur lors de l'ajout d'un objectif par l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Update goal from a user
     * @param userId user id
     * @param idGoal goal id
     * @param goal goal to update
     * @return the updated goal
     */
    @PutMapping("/financewise/users/{userId}/goals/{idGoal}")
    public ResponseEntity<GoalsDTO> updateGoals(@PathVariable int userId, @PathVariable int idGoal, @RequestBody GoalsDTO goal) {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(goalService.updateGoal(userId, idGoal, goal));
        } catch (Exception e) {
            appLogger.error(null, "[GoalsService] Erreur lors de la mise à jour de l'objectif de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Delete goal from a user
     * @param idUser user id
     * @param idGoal goal id
     * @return the deleted goal
     */
    @DeleteMapping("/financewise/users/{idUser}/goals/{idGoal}")
    public ResponseEntity<GoalsDTO> deleteGoal(@PathVariable int idUser, @PathVariable int idGoal) {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(goalService.deleteGoal(idUser, idGoal));
        } catch (Exception e) {
            appLogger.error(null, "Erreur lors de la suppression de l'objectif, (User ID : " + idUser + " / Goal ID : "+ idGoal + " ) :  " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }
}
