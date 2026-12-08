package be.helmo.api.infrastructure.repository;

import be.helmo.api.infrastructure.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

@Repository
public interface IRoleRepository extends JpaRepository<Role, Integer> {
    // This method is used to find a role by its name
    Optional<Role> findByName(String role);

    // This method is used to reset the counter of the role id
    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_role', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
}
