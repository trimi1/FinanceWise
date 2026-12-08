package be.helmo.api.infrastructure.repository;

import be.helmo.api.app.ApiApplication;

import be.helmo.api.infrastructure.model.Category;
import be.helmo.api.infrastructure.model.Currency;
import be.helmo.api.infrastructure.model.Role;
import be.helmo.api.infrastructure.model.User;
import org.springframework.transaction.annotation.Transactional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(classes = ApiApplication.class)
@ActiveProfiles("test")
public class ICategoryRepositoryTests {
    @Autowired
    private ICategoryRepository repository;
    @Autowired
    private ICurrencyRepository deviseRepository;
    @Autowired
    private IUserRepository userRepository;
    @Autowired
    private IRoleRepository roleRepository;

    @Test
    @Transactional
    public void should_save_categorie() {
        Currency currency = new Currency("Euro");
        Role role = new Role("Admin");
        User user = new User("Manca", "Mirko", "m.manca@student.helmo.be", "P4$$word", "m4loje", role);
        Category categorie = new Category("Voiture", 2000.0, currency, user);

        deviseRepository.save(currency);
        roleRepository.save(role);
        userRepository.save(user);
        repository.save(categorie);

        Optional<Category> founded = repository.findByName("Voiture");
        assertTrue(founded.isPresent());

        assertEquals("Euro", founded.get().getCurrency().getName());
        assertEquals("Manca", founded.get().getUser().getLastName());
        assertEquals("Voiture", founded.get().getName());
    }
}
