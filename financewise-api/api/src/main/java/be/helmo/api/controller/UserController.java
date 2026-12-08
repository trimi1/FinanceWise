package be.helmo.api.controller;

import be.helmo.api.dto.StatDTO;
import be.helmo.api.dto.UserDTO;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
public class UserController {

    private final UserService userService;

    private final AppLogger appLogger;

    @Autowired
    public UserController(UserService userService, AppLogger appLogger) {
        this.userService = userService;
        this.appLogger = appLogger;
    }

    /**
     * Get user information.
     * @param userId user id.
     * @param fields fields to get.
     * @return the user information.
     */
    @GetMapping("/financewise/users/{userId}")
    public ResponseEntity<Map<String, Object>> getUserInformation(@PathVariable int userId, @RequestParam(required = false) String fields) {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(userService.getUserInformations(userId, fields));
        } catch (Exception e) {
            appLogger.error(null, "[UserService] Erreur lors de la récupération des informations de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    @GetMapping("/financewise/users/{userId}/stat/{devise}")
    public ResponseEntity<StatDTO> getUserStatistics(@PathVariable int userId, @PathVariable String devise) {
        try {
            //TODO : check BUG
            return ResponseEntity.status(HttpStatus.OK).body(userService.getStat(userId, devise));
        } catch (Exception e) {
            appLogger.error(null, "[UserService] Erreur lors de la récupération des statistiques de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }



    /**
     * Update a user code.
     * @param userId user id.
     * @return the updated user.
     */
    @PostMapping("/financewise/users/{userId}")
    public ResponseEntity<UserDTO> updateUserCode(@PathVariable int userId) {
        try {
            return ResponseEntity.ok(userService.updateUser(userId));
        } catch (Exception e) {
            appLogger.error(null, "[UserService] Erreur lors de la modification de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Logout a user and expire the token.
     * @param userId user id.
     * @param request the request.
     * @return the status of the request.
     */
    @PostMapping("/financewise/users/{userId}/logout")
    public ResponseEntity<HttpStatus> logout(@PathVariable int userId, HttpServletRequest request) {
        try {
            final String authorizationHeader = request.getHeader("Authorization");
            final String token = authorizationHeader.substring(7);
            userService.logout(userId, token);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            appLogger.error(null, "[UserService] Erreur lors de la déconnexion de l'utilisateur : " + userId + ") : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }

    }
}
