package be.helmo.api.infrastructure.repository;

import be.helmo.api.infrastructure.model.Currency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Repository
public interface ICurrencyRepository extends JpaRepository<Currency, Integer> {

    Optional<Currency> findByName(String name);

    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_currency', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
}
