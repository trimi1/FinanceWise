package be.helmo.api.infrastructure.repository;

import be.helmo.api.infrastructure.model.HasFriends;
import be.helmo.api.infrastructure.model.Permission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Repository
public interface IHasFriendsRepository extends JpaRepository<HasFriends, Integer> {

    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_has_friends', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
    List<HasFriends> findByUserId(int id);

    Optional<HasFriends> findByUserIdAndFriendId(int userId, int friendId);

    boolean existsByUserIdAndFriendId(int userId, int friendId);
}
