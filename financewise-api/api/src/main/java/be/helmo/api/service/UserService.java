package be.helmo.api.service;

import be.helmo.api.dto.*;
import be.helmo.api.dto.mappers.UserMapper;
import be.helmo.api.errors.CurrencyNotFoundException;
import be.helmo.api.errors.RoleNotFoundException;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.infrastructure.model.*;
import be.helmo.api.infrastructure.model.Currency;
import be.helmo.api.infrastructure.repository.*;
import be.helmo.api.tools.Utils;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.*;

/**
 * Service class for managing user resources.
 */
@Service
public class UserService {

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private IRoleRepository roleRepository;

    @Autowired
    private ICategoryRepository categoryRepository;

    @Autowired
    private ICurrencyRepository deviseRepository;

    @Autowired
    private IExpenseRepository expenseRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    private final Utils utils;

    @Autowired
    private AppLogger appLogger;

    public UserService() {
        this.utils = new Utils(new Random());
    }

    private Role getDefaultRole() throws RoleNotFoundException {
        return roleRepository.findByName("User").orElseThrow(()-> new RoleNotFoundException("Default Role not found"));
    }

    private Currency getDefaultDevise() throws CurrencyNotFoundException {
        return deviseRepository.findByName("Euro").orElseThrow(() -> new CurrencyNotFoundException("Currency euro not found"));
    }

    @Transactional(rollbackOn = Exception.class)
    public AuthenticationResponseDTO register(RegisterUserDto request) throws RoleNotFoundException, CurrencyNotFoundException {
        appLogger.trace(null, "[UserService] Début de l'inscription de l'utilisateur : " + request.firstName() + " " + request.lastName());
        String password = passwordEncoder.encode(request.password());
        List<String> codes = userRepository.findAllCodes();
        String code = this.utils.generateCode(codes);
        Role role = getDefaultRole();
        Currency currency = getDefaultDevise();
        User userSaved = userRepository.save(new User(request.lastName(), request.firstName(), request.email(), password, code, role));
        categoryRepository.save(new Category("Economie", 0.0, currency, userSaved));
        categoryRepository.save(new Category("Investissement", 0.0, currency, userSaved));
        String tokenResponse = jwtService.generateToken(userSaved, userSaved.getId(), role.getName());
        appLogger.trace(userSaved, "[UserService] Fin de l'inscription de l'utilisateur : " + request.firstName() + " " + request.lastName());
        appLogger.info(userSaved, "Nouvelle inscription : " + request.email());
        return new AuthenticationResponseDTO(tokenResponse, 0L, userSaved.getId(),"");
    }

    public AuthenticationResponseDTO authenticate(LoginUserDto request) throws UserNotFoundException {
        appLogger.trace(null, "[AuthService] Tentative de connexion pour l'utilisateur : " + request.email());
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        User user = userRepository.findByEmail(request.email()).orElseThrow(() -> new UserNotFoundException("Utilisateur introuvable : " + request.email()));
        String tokenResponse = jwtService.generateToken(user, user.getId(), user.getRole().getName());
        appLogger.info(user, "[AuthService] L'utilisateur : " + user.getFullname() + " s'est connecté.");
        return new AuthenticationResponseDTO(tokenResponse, 0L, user.getId(),"");
    }

    public void logout(int userID, String token) {
        jwtService.expireToken(token);
        appLogger.info(null, "L'utilisateur " + userID + " s'est déconnecté et le token a été expiré.");
    }

    public Map<String, Object> getUserInformations(int userId, String fields) throws UserNotFoundException {
        Map<String, Object> informations = new HashMap<>();
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        if (fields != null) {
            String[] fieldArray = fields.split(",");
            for (String field : fieldArray) {
                switch (field.trim()) {
                    case "id":
                        informations.put("id", user.getId());
                        break;
                    case "lastName":
                        informations.put("lastName", user.getLastName());
                        break;
                    case "firstName":
                        informations.put("firstName", user.getFirstName());
                        break;
                    case "email":
                        informations.put("email", user.getEmail());
                        break;
                    case "code":
                        informations.put("code", user.getCode());
                        break;
                    case "role":
                        informations.put("role", user.getRole().getName());
                        break;
                }
            }
        }

        return informations;
    }

    public UserDTO updateUser(int userId) throws UserNotFoundException {
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        appLogger.trace(user, "[UserService] Début de la modification du code de l'utilisateur");
        List<String> codes = userRepository.findAllCodes();
        String newCode = this.utils.generateCode(codes);
        user.setCode(newCode);
        User updatedUser = userRepository.save(user);
        appLogger.trace(user, "[UserService] Fin de la modification du code de l'utilisateur");
        appLogger.info(user, "Le code de l'utilisateur a été mis à jour (Nouveau code: " + newCode + ")");
        return UserMapper.toDTO(updatedUser);
    }

    public StatDTO getStat(int userId, String devise) {
        YearMonth currentMonth = YearMonth.now();
        LocalDateTime startOfMonth = currentMonth.atDay(1).atStartOfDay();
        LocalDateTime endOfMonth = currentMonth.atEndOfMonth().atTime(23, 59, 59);

        List<Expense> expenses = expenseRepository.findUserExpensesByCurrencyThisMonth(userId, devise, startOfMonth, endOfMonth);
        List<Expense> investments = expenses.stream()
                .filter(expense -> expense.getCategory() != null && "Investissement".equalsIgnoreCase(expense.getCategory().getName()))
                .toList();

        List<Expense> economs = expenses.stream()
                .filter(expense -> expense.getCategory() != null && "Economie".equalsIgnoreCase(expense.getCategory().getName()))
                .toList();

        List<Expense> goals = expenses.stream()
                .filter(expense -> expense.getGoal() != null)
                .toList();

        int depenseCount = expenses.size();
        double depenseAmount = expenses.stream().mapToDouble(Expense::getAmount).sum();

        int investmentCount = investments.size();
        double investmentsAmount = investments.stream().mapToDouble(Expense::getAmount).sum();

        int ecoCount = economs.size();
        double ecoAmount = economs.stream().mapToDouble(Expense::getAmount).sum();

        int goalCount = goals.size();
        double goalAmount = goals.stream().mapToDouble(Expense::getAmount).sum();

        return new StatDTO(depenseCount, depenseAmount,
                investmentCount,investmentsAmount,
                ecoCount, ecoAmount,
                goalCount, goalAmount);
    }
}
