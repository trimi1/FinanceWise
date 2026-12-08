package be.helmo.api.controller;

import be.helmo.api.dto.CodeDTO;
import be.helmo.api.dto.FriendsLinkDTO;
import be.helmo.api.errors.FriendsHimselfException;
import be.helmo.api.errors.friendsException.FriendsNotFoundException;
import be.helmo.api.errors.FriendsUniqueException;
import be.helmo.api.service.AppLogger;
import be.helmo.api.service.FriendsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

/**
 * Controller for managing friends-related operations.
 * Provides endpoints for adding, updating, retrieving, and deleting friends.
 */
@RestController
public class FriendsController {

    private final FriendsService friendsService;

    private final AppLogger appLogger;

    @Autowired
    public FriendsController(FriendsService friendsService, AppLogger appLogger) {
        this.friendsService = friendsService;
        this.appLogger = appLogger;
    }

    /**
     * Get all friends of a user.
     * @param id user id of the user.
     * @return the list of friends of the user.
     */
    @GetMapping("/financewise/users/{id}/friends")
    public ResponseEntity<List<FriendsLinkDTO>> getUserFriends(@PathVariable int id) {
        try {
            return ResponseEntity.ok(friendsService.getFriends(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Add a friend to a user.
     * @param sendUserId user id of the user who wants to add a friend.
     * @param body the code of the friend to add.
     * @return the friend added.
     */
    @PostMapping("/financewise/users/{sendUserId}/friends")
    public ResponseEntity<FriendsLinkDTO> addFriends(@PathVariable Integer sendUserId,  @RequestBody CodeDTO body) {
        try {

            return ResponseEntity.ok(friendsService.createLinkFriends(sendUserId, body.code()));
        } catch (FriendsHimselfException | FriendsUniqueException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (FriendsNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Update the permission of a friend.
     * @param sendUserId user id of the user who wants to update the permission.
     * @param receiveUserId user id of the friend to update the permission.
     * @param name the new permission.
     */
    @PutMapping("/financewise/users/{sendUserId}/friends/{receiveUserId}/permission/{name}")
    public ResponseEntity<FriendsLinkDTO> updateFriendsPermission(@PathVariable Integer sendUserId,
                                                                  @PathVariable Integer receiveUserId,
                                                                  @PathVariable String name) {
        try {
            return ResponseEntity.ok(friendsService.updatePermission(sendUserId, receiveUserId, name));
        } catch (Exception e) {
            appLogger.error(null, "[FriendsService] Échec de la mise à jour de la permission de l'utilisateur " + sendUserId + " pour l'ami " + receiveUserId + " : " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Delete a friend from a user.
     * @param id user id of the user who wants to delete a friend.
     * @param friendId user id of the friend to delete.
     */
    @DeleteMapping("/financewise/users/{id}/friends/{friendId}")
    public ResponseEntity<FriendsLinkDTO> deleteFriends(@PathVariable int id, @PathVariable int friendId) {
        try {
            return ResponseEntity.ok(friendsService.deleteFriend(id, friendId));
        } catch (Exception e) {
            appLogger.error(null, "[FriendsService] Échec de la suppression de l'ami " + friendId + " de l'utilisateur " + id + " : " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }

    }
}
