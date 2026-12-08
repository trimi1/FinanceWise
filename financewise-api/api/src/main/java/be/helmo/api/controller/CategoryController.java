package be.helmo.api.controller;

import be.helmo.api.dto.CategoryDTO;
import be.helmo.api.dto.mappers.CategoryMapper;
import be.helmo.api.infrastructure.model.Category;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CategoryController {

    private final CategoryService categoryService;

    private final AppLogger appLogger;

    @Autowired
    public CategoryController(CategoryService categoryService, AppLogger appLogger) {
        this.categoryService = categoryService;
        this.appLogger = appLogger;
    }

    /**
     * Get all categories from a user
     * @param userId user id
     * @return the list of categories from a user
     */
    @GetMapping("/financewise/users/{userId}/categories")
    public ResponseEntity<List<CategoryDTO>> getUserCategories(@PathVariable int userId) {
        try {
            List<Category> categories = categoryService.getAllUsersCategories(userId);
            List<CategoryDTO> categorieDTOS = CategoryMapper.toDTOList(categories);
            return ResponseEntity.ok(categorieDTOS);
        } catch (Exception e) {
            appLogger.error(null, "[CategoryService] Erreur lors de la récupération des catégories de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Add category to a user
     * @param userId user id
     * @param category category to add
     * @return the added category
     */
    @PostMapping("/financewise/users/{userId}/categories")
    public ResponseEntity<CategoryDTO> createCategory(@PathVariable int userId, @RequestBody CategoryDTO category) {
        try {
            return ResponseEntity.ok(categoryService.addCategory(userId, category));
        } catch (Exception e) {
            appLogger.error(null, "[CategoryService] Erreur lors de l'ajout d'une catégorie par : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Update category from a user
     * @param userId user id
     * @param categoryId category id
     * @param category category to update
     * @return the updated category
     */
    @PutMapping("/financewise/users/{userId}/categories/{categoryId}")
    public ResponseEntity<CategoryDTO> updateCategory(@PathVariable int userId, @PathVariable int categoryId, @RequestBody CategoryDTO category) {
        try {
            return ResponseEntity.ok(categoryService.updateCategory(userId, categoryId, category));
        } catch (Exception e) {
            appLogger.error(null, "[CategoryService] Erreur lors de la modification d'une catégorie par : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Delete category from a user
     * @param userId user id
     * @param categoryId category id
     * @return the deleted category
     */
    @DeleteMapping("/financewise/users/{userId}/categories/{categoryId}")
    public ResponseEntity<CategoryDTO> deleteCategory(@PathVariable int userId, @PathVariable int categoryId) {
        try {
            return ResponseEntity.ok(categoryService.deleteCategory(userId, categoryId));
        } catch (Exception e) {
            appLogger.error(null, "[CategoryService] Erreur lors de la suppression d'une catégorie par : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }
}
