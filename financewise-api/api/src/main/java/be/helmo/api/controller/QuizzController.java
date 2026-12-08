package be.helmo.api.controller;

import be.helmo.api.dto.QuizzDTO;
import be.helmo.api.dto.QuizzInfoDTO;
import be.helmo.api.dto.QuizzTryDTO;
import be.helmo.api.errors.QuizzNotFoundException;
import be.helmo.api.service.QuizzService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class QuizzController {

    private final QuizzService quizzService;

    @Autowired
    public QuizzController(QuizzService quizzService) {
        this.quizzService = quizzService;
    }

    @GetMapping("/financewise/quizzes")
    public ResponseEntity<Map<Integer, QuizzInfoDTO>> getQuizzInformation() {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(quizzService.getQuizzInformation());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/financewise/quizzes/{id}")
    public ResponseEntity<QuizzDTO> getQuizzById(@PathVariable int id) {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(quizzService.getQuizzById(id));
        } catch (QuizzNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/financewise/users/{userId}/quizzes")
    public ResponseEntity<List<QuizzTryDTO>> getBestScoresOfUser(@PathVariable int userId) {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(quizzService.getBestScoresOfUser(userId));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Save the result of a quizz for a user.
     * @param userId user id.
     * @param result result of the quizz.
     * @return the list of quizz results.
     */
    @PostMapping("/financewise/users/{userId}/quizzes")
    public ResponseEntity<List<QuizzTryDTO>> saveQuizzResult(@PathVariable int userId, @RequestBody QuizzTryDTO result) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(quizzService.saveQuizzResult(userId, result));
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

}
