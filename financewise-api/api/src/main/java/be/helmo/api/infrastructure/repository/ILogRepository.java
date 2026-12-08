package be.helmo.api.infrastructure.repository;

import be.helmo.api.infrastructure.model.Log;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;


public interface ILogRepository extends JpaRepository<Log, Integer> {

    Page<Log> findByUserEmail(String userEmail, Pageable pageable);

    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_log', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
}
