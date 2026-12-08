package be.helmo.api.service;

import be.helmo.api.dto.LogDTO;
import be.helmo.api.dto.UserDTO;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.infrastructure.model.Level;
import be.helmo.api.infrastructure.model.Log;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.ILevelRepository;
import be.helmo.api.infrastructure.repository.ILogRepository;
import be.helmo.api.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.util.Optional;

/**
 * Service class for managing log resources.
 */
@Service
public class LogService {

    @Autowired
    private ILogRepository logRepository;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private ILevelRepository levelRepository;

    public LogService() {
    }

    public Page<LogDTO> getLogs(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "date"));
        Page<Log> logs = logRepository.findAll(pageable);

        if (logs.getContent().size() < size && page == logs.getTotalPages() - 1) {
            size = (int) logs.getTotalElements();
            pageable = PageRequest.of(0, size, Sort.by(Sort.Direction.DESC, "date"));
            logs = logRepository.findAll(pageable);
        }

        return logs.map(log -> {
            Level level = levelRepository.findById(log.getLevel().getIdLevel()).orElse(new Level("Niveau de log introuvable."));
            if (log.getUser() != null) {
                Optional<User> handleUser = userRepository.findById(log.getUser().getId());
                if (handleUser.isPresent()) {
                    User user = handleUser.get();
                    return new LogDTO(
                            new UserDTO(user.getId(), user.getLastName(), user.getFirstName(), user.getEmail(), user.getCode()),
                            log.getAction(),
                            log.getDate(),
                            level.getDescription()
                    );
                }
            }

            return new LogDTO(null, log.getAction(), log.getDate(), level.getDescription());
        });
    }

    public Page<LogDTO> getUserLog(int page, int size, String userEmail) throws UserNotFoundException {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "date"));
        Page<Log> logs = logRepository.findByUserEmail(userEmail, pageable);
        User user = userRepository.findByEmail(userEmail).orElseThrow(() -> new UserNotFoundException("Cette adresse mail n'existe pas."));

        if (logs.getContent().size() < size && page == logs.getTotalPages() - 1) {
            size = (int) logs.getTotalElements();
            pageable = PageRequest.of(0, size, Sort.by(Sort.Direction.DESC, "date"));
            logs = logRepository.findAll(pageable);
        }

        return logs.map(log -> {
            Level level = levelRepository.findById(log.getLevel().getIdLevel()).orElse(new Level("Niveau de log introuvable."));
            if (log.getUser() != null) {
                return new LogDTO(
                        new UserDTO(user.getId(), user.getLastName(), user.getFirstName(), user.getEmail(), user.getCode()),
                        log.getAction(),
                        log.getDate(),
                        level.getDescription()
                );
            } else {
                return new LogDTO(null, log.getAction(), log.getDate(), level.getDescription());
            }
        });
    }

}
