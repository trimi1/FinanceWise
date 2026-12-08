package be.helmo.api.infrastructure.repository;

import be.helmo.api.app.ApiApplication;
import be.helmo.api.infrastructure.model.*;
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
public class ICurrencyRepositoryTests {
    @Autowired
    private ICurrencyRepository repository;


    @Test
    @Transactional
    public void should_insert_devise() {
        Currency currency = new Currency("Pound");
        repository.save(currency);
        Optional<Currency> founderDevise = repository.findByName("Pound");
        assertTrue(founderDevise.isPresent());
    }
}
