package be.helmo.api.infrastructure.repository;

import be.helmo.api.infrastructure.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface IExpenseRepository extends JpaRepository<Expense, Integer> {

    Optional<Expense> findByName(String name);

    List<Expense> findByCategory_Name(String name);

    List<Expense> findByCategory_Id(Integer id);

    List<Expense> findByGoal_Id(Integer id);

    List<Expense> findByUser_IdAndCategory_Name(int userId, String name);

    List<Expense> findByUser_Id(int id);

    @Query("SELECT e FROM Expense e WHERE e.user.idUser = :userId AND e.currency.name = :currencyName AND e.date BETWEEN :startOfMonth AND :endOfMonth")
    List<Expense> findUserExpensesByCurrencyThisMonth(
            @Param("userId") int userId,
            @Param("currencyName") String currencyName,
            @Param("startOfMonth") LocalDateTime startOfMonth,
            @Param("endOfMonth") LocalDateTime endOfMonth
    );

    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_expense', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
}
