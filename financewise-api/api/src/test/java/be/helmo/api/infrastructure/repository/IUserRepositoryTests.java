package be.helmo.api.infrastructure.repository;

import be.helmo.api.app.ApiApplication;
import be.helmo.api.infrastructure.model.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(classes = ApiApplication.class)
@ActiveProfiles("test")
public class IUserRepositoryTests {
    @Autowired
    private IUserRepository userRepository;
    @Autowired
    private IRoleRepository roleRepository;

    @Test
    @Transactional
    public void should_save_utilisateur() {
        Role role = new Role("Boss");
        User user = new User("Juve", "Matteo", "m.juve@student.helmo.be", "P4$$word", "a1b2c3", role);
        roleRepository.save(role);
        userRepository.save(user);
        Optional<User> founded = userRepository.findByEmail("m.juve@student.helmo.be");
        Optional<Role> foundedRole = roleRepository.findByName("Boss");
        assertTrue(founded.isPresent());
        assertEquals(1, userRepository.count());

        assertEquals("Juve", founded.get().getLastName());
        assertEquals("Matteo", founded.get().getFirstName());
        assertEquals("P4$$word", founded.get().getPassword());
        assertEquals("a1b2c3", founded.get().getCode());
        assertEquals("m.juve@student.helmo.be", founded.get().getEmail());
        assertEquals("Boss", founded.get().getRole().getName());
    }

}
