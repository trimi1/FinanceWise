package be.helmo.api.service;

import be.helmo.api.infrastructure.model.Level;
import be.helmo.api.infrastructure.model.Log;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.ILevelRepository;
import be.helmo.api.infrastructure.repository.ILogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

/**
 * Service class for managing log resources.
 */
@Service
public class AppLogger {

    @Autowired
    private ILogRepository logRepository;

    @Autowired
    private ILevelRepository levelRepository;

    public AppLogger() {
    }

    private void save(String action, User user, Optional<Level> level) {
        if(level.isPresent()) {
            Log log = new Log(action, user, level.get(), LocalDateTime.now());
            logRepository.save(log);
        }
    }

    public void trace(User user, String action) {
        Optional<Level> level = levelRepository.findById(1);
        save(action, user, level);
    }

    public void info(User user, String action) {
        Optional<Level> level = levelRepository.findById(2);
        if(level.isPresent()) {
            Log log = new Log(" " + action, user, level.get(), LocalDateTime.now());
            logRepository.save(log);
        }
    }

    public void warn(User user, String action) {
        Optional<Level> level = levelRepository.findById(3);
        save(action, user, level);
    }

    public void error(User user, String action) {
        Optional<Level> level = levelRepository.findById(4);
        save(action, user, level);
    }
}
