package be.helmo.api.infrastructure.repository;

import be.helmo.api.app.ApiApplication;
import be.helmo.api.infrastructure.model.*;
import org.springframework.transaction.annotation.Transactional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(classes = ApiApplication.class)
@ActiveProfiles("test")
public class IExpenseRepositoryTests {
    @Autowired
    IExpenseRepository depenseRepository;
    @Autowired
    ICurrencyRepository deviseRepository;
    @Autowired
    IRoleRepository roleRepository;
    @Autowired
    IUserRepository userRepository;
    @Autowired
    ICategoryRepository categorieRepository;
    @Autowired
    IGoalsRepository goalsRepository;

    @BeforeEach
    public void setUp() {
        depenseRepository.deleteAll();
        categorieRepository.deleteAll();
        goalsRepository.deleteAll();
        deviseRepository.deleteAll();
        userRepository.deleteAll();
        roleRepository.deleteAll();
    }

    @Test
    @Transactional
    public void should_insert_depense() {
        Currency currency = new Currency("Dollars");
        Role role = new Role("Co-Worker");
        User user = new User("Lemaire", "Nicolas", "n.lemaire@student.helmo.be", "P4$$word", "m4loje", role);
        Category categorie = new Category("Maison", 2000.0, currency, user);
        Goal goal = new Goal("Ferrari", 215713, LocalDate.of(2025, 1, 1).atStartOfDay(), currency, "Met 1 euro dans un pot tous les jours.", user);
        Expense expense = new Expense("Ferrari I", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, user);

        deviseRepository.save(currency);
        roleRepository.save(role);
        userRepository.save(user);
        categorieRepository.save(categorie);
        goalsRepository.save(goal);
        depenseRepository.save(expense);

        Optional<Expense> foundedDepense = depenseRepository.findByName("Ferrari I");
        assertTrue(foundedDepense.isPresent());

        assertEquals(1, depenseRepository.count());
        assertEquals("Ferrari I", foundedDepense.get().getName());
        assertEquals(1000, foundedDepense.get().getAmount());
        assertEquals("Dollars", foundedDepense.get().getCurrency().getName());

        assertEquals(13, foundedDepense.get().getDate().getDayOfMonth());
        assertEquals(11, foundedDepense.get().getDate().getMonthValue());
        assertEquals(2024, foundedDepense.get().getDate().getYear());

        assertEquals("Maison", foundedDepense.get().getCategory().getName());
        assertEquals("Ferrari", foundedDepense.get().getGoal().getName());
        assertEquals("n.lemaire@student.helmo.be", foundedDepense.get().getUser().getEmail());
    }

    @Test
    @Transactional
    public void should_filter_when_categories() {
        Currency currency = new Currency("Dollars");
        Role role = new Role("Co-Worker");
        User user = new User("Lemaire", "Nicolas", "n.lemaire@student.helmo.be", "P4$$word", "m4loje", role);
        Category categorie = new Category("Maison", 2000.0, currency, user);
        Category snCategorie = new Category("Voiture", 1500.0, currency, user);
        Goal goal = new Goal("Ferrari", 215713, LocalDate.of(2025, 1, 1).atStartOfDay(), currency, "Met 1 euro dans un pot tous les jours.", user);
        Expense expense = new Expense("Ferrari I", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, user);
        Expense expenseSn = new Expense("Ferrari II", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), snCategorie, goal, user);
        Expense expenseTh = new Expense("Ferrari III", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, user);

        deviseRepository.save(currency);
        roleRepository.save(role);
        userRepository.save(user);
        categorieRepository.save(categorie);
        categorieRepository.flush();
        categorieRepository.save(snCategorie);
        categorieRepository.flush();

        goalsRepository.save(goal);
        goalsRepository.flush();

        depenseRepository.save(expense);
        depenseRepository.flush();
        depenseRepository.save(expenseSn);
        depenseRepository.flush();
        depenseRepository.save(expenseTh);
        depenseRepository.flush();

        Optional<Expense> foundedDepense = depenseRepository.findByName("Ferrari I");
        assertTrue(foundedDepense.isPresent());

        Optional<Expense> foundedDepenseSn = depenseRepository.findByName("Ferrari II");
        assertTrue(foundedDepenseSn.isPresent());

        Optional<Expense> foundedDepenseTh = depenseRepository.findByName("Ferrari III");
        assertTrue(foundedDepenseTh.isPresent());

        List<Expense> depens = depenseRepository.findByCategory_Name("Maison");
        assertEquals(2, depens.size());
    }

    @Test
    @Transactional
    public void should_filter_by_id() {
        Currency currency = new Currency("Dollars");
        Role role = new Role("Co-Worker");
        User user = new User("Lemaire", "Nicolas", "n.lemaire@student.helmo.be", "P4$$word", "m4loje", role);
        User userSn = new User("Boucher", "Louis", "l.boucher@student.helmo.be", "P4$$word", "m4lojx", role);
        Category categorie = new Category("Maison", 2000.0, currency, user);
        Goal goal = new Goal("Ferrari", 215713, LocalDate.of(2025, 1, 1).atStartOfDay(), currency, "Met 1 euro dans un pot tous les jours.", user);
        Expense expense = new Expense("Ferrari I", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, user);
        Expense expenseSn = new Expense("Ferrari II", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, userSn);
        Expense expenseTh = new Expense("Ferrari III", 1000, currency, LocalDate.of(2024, 11, 13).atStartOfDay(), categorie, goal, user);

        deviseRepository.save(currency);
        deviseRepository.flush();
        roleRepository.save(role);
        roleRepository.flush();
        userRepository.save(user);
        userRepository.flush();
        userRepository.save(userSn);
        userRepository.flush();
        categorieRepository.save(categorie);
        goalsRepository.save(goal);
        depenseRepository.save(expense);
        depenseRepository.flush();
        depenseRepository.save(expenseSn);
        depenseRepository.flush();
        depenseRepository.save(expenseTh);
        depenseRepository.flush();

        List<Expense> depens = depenseRepository.findByUser_Id(user.getId());
        assertEquals(2, depens.size());
    }
}
