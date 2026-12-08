package be.helmo.api.controller;

import be.helmo.api.dto.ExpenseDTO;
import be.helmo.api.dto.mappers.ExpenseMapper;
import be.helmo.api.infrastructure.model.Expense;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.ExpenseService;
import be.helmo.api.service.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
public class ExpenseController {

    private final ExpenseService expenseService;

    private final AppLogger appLogger;

    private final JwtService jwtService;

    @Autowired
    public ExpenseController(ExpenseService expenseService, AppLogger appLogger, JwtService jwtService) {
        this.expenseService = expenseService;
        this.appLogger = appLogger;
        this.jwtService = jwtService;
    }


    @GetMapping("/financewise/users/{userId}/expenses")
    public ResponseEntity<List<ExpenseDTO>> getExpensesByUserIdAndCategories(@PathVariable int userId, @RequestParam(required = false) String category) {
        try {
            if(category != null) {
                return ResponseEntity.ok(expenseService.getExpensesByUserIdAndCategories(userId, category));
            } else {
                List<Expense> expenses = expenseService.getExpensesByUserId(userId);
                List<ExpenseDTO> expenseDTO = ExpenseMapper.toDTOList(expenses);
                return ResponseEntity.ok(expenseDTO);
            }
        } catch (Exception e) {
            appLogger.error(null, "[ExpenseService] Erreur lors de la récupération des dépenses (User ID : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    @GetMapping("/financewise/expenses")
    public ResponseEntity<List<ExpenseDTO>> getFilteredExpenses(@RequestParam() String category,
                                                                @RequestParam(required = false) String lastName,
                                                                @RequestParam(required = false) String firstName) {
        try {
            if(lastName != null && firstName != null) {
                return ResponseEntity.ok(expenseService.getExpensesByUserFullNameAndCategories(category, lastName, firstName));
            }
            return ResponseEntity.ok(expenseService.getExpensesForCategories(category));
        } catch (Exception e) {
            appLogger.error(null, "[ExpenseService] Erreur lors de la récupération des dépenses : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Add an expense for a user with the given id.
     * @param impactedUserId user id of the impacted user.
     * @param expense expense to add.
     * @param token jwt token of the user containing the user id.
     * @return the added expense.
     */
    @PostMapping("/financewise/users/{impactedUserId}/expenses")
    public ResponseEntity<ExpenseDTO> addDepenses(@PathVariable int impactedUserId, @RequestBody ExpenseDTO expense, @RequestHeader("Authorization") String token) {
        try {
            String jwt = token.substring(7);
            int userId = jwtService.extractUserId(jwt);
            return ResponseEntity.status(HttpStatus.CREATED).body(expenseService.addExpense(userId, impactedUserId, expense));
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Update an expense for a user with the given id.
     * @param impactedUserId user id of the impacted user.
     * @param expenseId expense id to update.
     * @param token jwt token of the user containing the user id.
     * @param expense expense to update.
     * @return the updated expense.
     */
    @PutMapping("/financewise/users/{impactedUserId}/expenses/{expenseId}")
    public ResponseEntity<ExpenseDTO> updateExpense(@PathVariable int impactedUserId, @PathVariable int expenseId, @RequestHeader("Authorization") String token, @RequestBody ExpenseDTO expense) {
        try {
            String jwt = token.substring(7);
            int userId = jwtService.extractUserId(jwt);
            return ResponseEntity.status(HttpStatus.OK).body(expenseService.updateExpense(userId, impactedUserId, expenseId, expense));
        } catch (Exception e) {
            appLogger.error(null, "[ExpenseService] Erreur lors de la mise à jour d'une dépense pour (User ID : " + impactedUserId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Delete an expense for a user with the given id.
     * @param impactedUserId user id of the impacted user.
     * @param expenseId expense id to delete.
     * @param token jwt token of the user containing the user id.
     * @return the deleted expense.
     */
    @DeleteMapping("/financewise/users/{impactedUserId}/expenses/{expenseId}")
    public ResponseEntity<ExpenseDTO> deleteExpense(@PathVariable int impactedUserId, @PathVariable int expenseId, @RequestHeader("Authorization") String token) {
        try {
            String jwt = token.substring(7);
            int userId = jwtService.extractUserId(jwt);
            return ResponseEntity.status(HttpStatus.OK).body(expenseService.deleteExpense(userId, impactedUserId, expenseId));
        } catch (Exception e) {
            appLogger.error(null, "[ExpenseService] Erreur lors de la suppression d'une dépense pour (User ID : " + impactedUserId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }
}
