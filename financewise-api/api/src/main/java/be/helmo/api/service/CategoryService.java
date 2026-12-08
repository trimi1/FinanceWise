package be.helmo.api.service;

import be.helmo.api.dto.CategoryDTO;
import be.helmo.api.dto.mappers.CategoryMapper;
import be.helmo.api.errors.CategoryNotSavedException;
import be.helmo.api.errors.CategoryNotUpdatedException;
import be.helmo.api.errors.CategoryNotFoundException;
import be.helmo.api.errors.CurrencyNotFoundException;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.infrastructure.model.Category;
import be.helmo.api.infrastructure.model.Currency;
import be.helmo.api.infrastructure.model.Expense;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.ICategoryRepository;
import be.helmo.api.infrastructure.repository.ICurrencyRepository;
import be.helmo.api.infrastructure.repository.IExpenseRepository;
import be.helmo.api.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class for managing category resources.
 */
@Service
public class CategoryService {

    @Autowired
    private ICategoryRepository categoryRepository;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private ICurrencyRepository deviseRepository;

    @Autowired
    private AppLogger appLogger;

    @Autowired
    private IExpenseRepository expenseRepository;

    public CategoryService() {
    }

    /**
     * Get all categories of a user.
     * @param idUser user id.
     * @return all categories of a user.
     */
    public List<Category> getAllUsersCategories(int idUser) {
        return categoryRepository.findByUser_Id(idUser);
    }

    /**
     * Add category to a user.
     * @param userId user id.
     * @param category category to add.
     * @return the added category.
     * @throws UserNotFoundException if the user is not found.
     * @throws CurrencyNotFoundException if the currency is not found.
     * @throws CategoryNotSavedException if the category is not saved.
     */
    public CategoryDTO addCategory(int userId, CategoryDTO category) throws UserNotFoundException, CurrencyNotFoundException, CategoryNotSavedException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("[CategoryService] Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "[CategoryService] Début de l'ajout d'une catégorie");
        if (categoryRepository.findByNameAndUser_Id(category.name(), userId).isPresent()){
            throw new CategoryNotSavedException("[CategoryService] Catégorie déjà existante : " + category.name());
        }

        Currency currency = deviseRepository.findByName(category.currency()).orElseThrow(()-> new CurrencyNotFoundException("[CategoryService] Devise introuvable: " + category.currency()));
        Category savedCategory = categoryRepository.save(new Category(category.name(), category.maximumAmount(), currency, user));
        appLogger.trace(user, "[CategoryService] Fin de l'ajout d'une catégorie");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a ajouté une catégorie");
        return CategoryMapper.toDTO(savedCategory);
    }

    /**
     * Update category to a user.
     * @param userId user id.
     * @param categoryId category id.
     * @param category category to update.
     * @return the updated category.
     * @throws UserNotFoundException if the user is not found.
     * @throws CategoryNotFoundException if the category is not found.
     * @throws CurrencyNotFoundException if the currency is not found.
     * @throws CategoryNotUpdatedException if the category is not updated.
     */
    public CategoryDTO updateCategory(int userId, int categoryId, CategoryDTO category) throws UserNotFoundException, CategoryNotFoundException, CurrencyNotFoundException, CategoryNotUpdatedException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("[CategoryService] Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "[CategoryService] Début de la modification d'une catégorie");
        Category defaultCategory = categoryRepository.findById(categoryId).orElseThrow(() -> new CategoryNotFoundException("[CategoryService] Catégorie introuvable ( ID : " + categoryId + " )"));
        if (!defaultCategory.getName().equals("Investissement") || !defaultCategory.getName().equals("Economie")) {
            defaultCategory.setName(category.name());
        }

        Optional<Category> existingCategory = categoryRepository.findByNameAndUser_Id(category.name(), userId);
        if (existingCategory.isPresent() && existingCategory.get().getId() != categoryId) {
            throw new CategoryNotUpdatedException("[CategoryService] Une autre catégorie avec le même nom existe déjà : " + category.name());
        }

        defaultCategory.setMaximumAmount(category.maximumAmount());
        defaultCategory.setCurrency(deviseRepository.findByName(category.currency()).orElseThrow(() -> new CurrencyNotFoundException("[CategoryService] Devise non trouvée : " + category.currency())));
        Category updatedCategory = categoryRepository.save(defaultCategory);
        appLogger.trace(user, "[CategoryService] Fin de la modification d'une catégorie");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a modifié une catégorie");
        return CategoryMapper.toDTO(updatedCategory);
    }

    /**
     * Delete category from a user.
     * @param userId user id.
     * @param categoryId category id.
     * @return the deleted category.
     * @throws UserNotFoundException if the user is not found.
     * @throws CategoryNotFoundException if the category is not found.
     * @throws CategoryNotUpdatedException if the category is not updated.
     */
    public CategoryDTO deleteCategory(int userId, int categoryId) throws UserNotFoundException, CategoryNotFoundException, CategoryNotUpdatedException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("Utilisateur non trouvé pour ID : " + userId));
        appLogger.trace(user, "Début de la supression d'une catégorie");
        Category category = categoryRepository.findById(categoryId).orElseThrow(() -> new CategoryNotFoundException("Catégorie introuvable ( ID : " + categoryId + " )"));
        if (category.getName().equals("Investissement") || category.getName().equals("Economie")) {
            throw new CategoryNotUpdatedException("Catégorie non supprimable : " + category.getName());
        }

        List<Expense> expenses = expenseRepository.findByCategory_Id(categoryId);
        for(Expense expense : expenses) {
            expense.setCategory(null);
            expenseRepository.save(expense);
        }
        categoryRepository.delete(category);
        appLogger.trace(user, "[CategoryService] Fin de la supression d'une catégorie");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a supprimé une catégorie");
        return CategoryMapper.toDTO(category);
    }

}
