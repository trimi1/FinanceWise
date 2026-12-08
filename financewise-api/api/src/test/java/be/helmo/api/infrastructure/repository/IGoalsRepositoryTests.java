package be.helmo.api.infrastructure.repository;

import be.helmo.api.app.ApiApplication;
import be.helmo.api.infrastructure.model.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(classes = ApiApplication.class)
@ActiveProfiles("test")
public class IGoalsRepositoryTests {
    @Autowired
    private IGoalsRepository goalsRepository;
    @Autowired
    private IUserRepository userRepository;
    @Autowired
    private IRoleRepository roleRepository;
    @Autowired
    private ICurrencyRepository deviseRepository;

    @Test
    @Transactional
    public void should_insert_objectif() {
        Currency currency = new Currency("Yen");
        Role role = new Role("Contributor");
        User user = new User("Dupont", "Claire", "c.dupont@student.helmo.be", "P4$$word", "95a8ze", role);
        Goal goal = new Goal("Lamborghini", 300000, LocalDate.of(2026, 6, 1).atStartOfDay(), currency, "Met 1 yen dans un pot tous les jours.", user);

        deviseRepository.save(currency);
        roleRepository.save(role);
        userRepository.save(user);
        goalsRepository.save(goal);

        Optional<Goal> founded = goalsRepository.findByName("Lamborghini");
        assertTrue(founded.isPresent());

        assertEquals("Lamborghini", founded.get().getName());
        assertEquals(300000, founded.get().getAmount());

        assertEquals(1, founded.get().getDeadline().getDayOfMonth());
        assertEquals(6, founded.get().getDeadline().getMonthValue());
        assertEquals(2026, founded.get().getDeadline().getYear());

        assertEquals("Yen", founded.get().getCurrency().getName());
        assertEquals("Met 1 yen dans un pot tous les jours.", founded.get().getRecommendation());
        assertEquals("Claire", founded.get().getUser().getFirstName());
    }

}
