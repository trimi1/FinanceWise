package be.helmo.api.controller;

import be.helmo.api.dto.LogDTO;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.service.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.HashMap;

import static org.springframework.http.RequestEntity.put;


@RestController
public class LogController {

    private final LogService logService;

    @Autowired
    public LogController(LogService logService) {
        this.logService = logService;
    }

    /**
     * Get all logs.
     * @param page the page number.
     * @param size the number of logs per page.
     * @return the logs.
     */
    @GetMapping("/financewise/logs")
    public ResponseEntity<Page<LogDTO>> getLogs(@RequestParam int page, @RequestParam int size) {
        try {
            return ResponseEntity.ok(logService.getLogs(page, size));
        } catch (Exception e) {
            System.out.println(e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @GetMapping("/financewise/users/{userEmail}/logs")
    public ResponseEntity<?> getUserLogs(@PathVariable String userEmail, @RequestParam int page, @RequestParam int size) {
        try {
            return ResponseEntity.ok(logService.getUserLog(page, size, userEmail));
        } catch (UserNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Collections.singletonMap("message", e.getMessage()));
        }
    }

}
