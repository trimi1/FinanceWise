package be.helmo.api.infrastructure.repository;

import be.helmo.api.dto.QuizzTryDTO;
import be.helmo.api.infrastructure.model.QuizzTry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface IQuizzTryRepository extends JpaRepository<QuizzTry, Integer> {

    @Query("SELECT new be.helmo.api.dto.QuizzTryDTO(qt.quizz.idQuizz , qt.user.idUser, MAX(qt.score)) " +
            "FROM QuizzTry qt " +
            "WHERE qt.user.idUser = :idUser " +
            "GROUP BY qt.quizz, qt.user.idUser")
    List<QuizzTryDTO> findHighestScoresByQuizForUser(@Param("idUser") Integer idUser);

    @Modifying
    @Transactional
    @Query(value = "DBCC CHECKIDENT ('ue25_26_quizz_try', RESEED, 0)", nativeQuery = true)
    void resetAutoIncrement();
}