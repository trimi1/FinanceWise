package be.helmo.api.controller;

import be.helmo.api.dto.AuthenticationResponseDTO;
import be.helmo.api.dto.LoginUserDto;
import be.helmo.api.dto.RegisterUserDto;
import be.helmo.api.errors.UserNotFoundException;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/financewise/auth")
public class AuthenticationController {

    private final UserService userService;

    private final AppLogger appLogger;

    @Autowired
    public AuthenticationController(UserService userService, AppLogger appLogger) {
        this.userService = userService;
        this.appLogger = appLogger;
    }

    /**
     * Register a user.
     * If the user is successfully registered, return 201 CREATED.
     * @param request the user to register.
     * @return the token and the user information.
     */
    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponseDTO> register(@RequestBody RegisterUserDto request) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(userService.register(request));
        } catch (Exception e) {
            appLogger.error(null, "[Registration] Erreur lors de l'enregistrement de l'utilisateur : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }

    /**
     * Authenticate a user.
     * if the user is not found, return a 500 status code.
     * @param request the user to authenticate.
     * @return the token and the user information.
     */
    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponseDTO> authenticate(@RequestBody LoginUserDto request) {
        try {
            return ResponseEntity.ok(userService.authenticate(request));
        } catch (UserNotFoundException e) {
            appLogger.error(null, "[Authentication] Erreur lors de l'authentification de l'utilisateur : " + e.getMessage());
            return ResponseEntity.status(500).build();
        }
    }
}
