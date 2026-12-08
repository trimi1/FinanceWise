package be.helmo.api.service;

import be.helmo.api.dto.QuizzDTO;
import be.helmo.api.dto.QuizzInfoDTO;
import be.helmo.api.dto.QuizzTryDTO;
import be.helmo.api.dto.mappers.QuizzMapper;
import be.helmo.api.errors.QuizzNotFoundException;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.infrastructure.model.Quizz;
import be.helmo.api.infrastructure.model.QuizzTry;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.IQuizzRepository;
import be.helmo.api.infrastructure.repository.IQuizzTryRepository;
import be.helmo.api.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Service class for managing quizz resources.
 */
@Service
public class QuizzService {

    @Autowired
    private IQuizzRepository quizzRepository;

    @Autowired
    private IQuizzTryRepository quizzTryRepository;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private AppLogger appLogger;

    /**
     * Get all quizz information linked to their id.
     * @return all quizz information linked to their id.
     */
    public Map<Integer, QuizzInfoDTO> getQuizzInformation() {
        List<Quizz> allquizz = quizzRepository.findAll();
        HashMap<Integer, QuizzInfoDTO> quizzInformations = new HashMap<>();
        for (Quizz quizz : allquizz) {
            quizzInformations.put(quizz.getId(), new QuizzInfoDTO(quizz.getId(), quizz.getTitle(), quizz.getRessourcesQuizz().size()));
        }
        return quizzInformations;
    }

    /**
     * Get a quizz by its id.
     * @param id the id of the quizz.
     * @return the quizz information.
     * @throws QuizzNotFoundException if the quizz is not found.
     */
    public QuizzDTO getQuizzById(int id) throws QuizzNotFoundException {
        Quizz quizz = quizzRepository.findByIdQuizz(id).orElseThrow(() -> new QuizzNotFoundException("Quiz not found"));
        return QuizzMapper.toDTO(quizz);
    }

    /**
     * Get the best scores by quizz .
     * @param userId the id of the user.
     * @return the best scores by quizz.
     */
    public List<QuizzTryDTO> getBestScoresOfUser(int userId) {
        return quizzTryRepository.findHighestScoresByQuizForUser(userId);
    }

    public List<QuizzTryDTO> saveQuizzResult(int userId, QuizzTryDTO result) throws QuizzNotFoundException, UserNotFoundException {
        Quizz quizz = quizzRepository.findByIdQuizz(result.idQuizz()).orElseThrow(() -> new QuizzNotFoundException("Quiz not found"));
        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
        appLogger.trace(user, "[QuizzService] Début de la sauvegarde du score de l'utilisateur");
        quizzTryRepository.save(new QuizzTry(quizz, user, result.score()));
        appLogger.trace(user, "[QuizzService] Fin de la sauvegarde du score de l'utilisateur");
        appLogger.info(user, "L'utilisateur " + user.getFullname() + " a eu un score de " + result.score() + " lors d'un quizz");
        return quizzTryRepository.findHighestScoresByQuizForUser(user.getId());
    }
}
