package be.helmo.api.service;

import be.helmo.api.dto.FriendsDTO;
import be.helmo.api.dto.FriendsLinkDTO;
import be.helmo.api.dto.PermissionDTO;
import be.helmo.api.dto.mappers.FriendsMapper;
import be.helmo.api.errors.*;
import be.helmo.api.errors.PermissionsException.PermissionNotFoundException;
import be.helmo.api.errors.friendsException.FriendsNotFoundException;
import be.helmo.api.infrastructure.model.HasFriends;
import be.helmo.api.infrastructure.model.Permission;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.IHasFriendsRepository;
import be.helmo.api.infrastructure.repository.IPermissionRepository;
import be.helmo.api.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Service class for managing friend resources.
 */
@Service
public class FriendsService {

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private IPermissionRepository permissionRepository;

    @Autowired
    private IHasFriendsRepository hasFriendsRepository;

    @Autowired
    private AppLogger appLogger;

    public FriendsService() {
    }

    /**
     * Get a user by its id.
     * @param id user id.
     * @return the user.
     * @throws UserNotFoundException if the user is not found.
     */
    private User getUserById(Integer id) throws UserNotFoundException {
        return userRepository.findById(id).orElseThrow(() -> new UserNotFoundException("User not found"));
    }

    /**
     * Get the friends list of a user.
     * @param id user id.
     * @return the friends list of a user.
     * @throws FriendsNotFoundException if a friend link is not found.
     */
    public List<FriendsLinkDTO> getFriends(int id) throws FriendsNotFoundException {
        List<HasFriends> friends = hasFriendsRepository.findByUserId(id);
        List<FriendsDTO> friendsDTOS = FriendsMapper.toDTOList(friends);
        List<FriendsLinkDTO> links = new ArrayList<>();

        for(FriendsDTO friendsDTO : friendsDTOS) {
            HasFriends friendLink = hasFriendsRepository.findByUserIdAndFriendId(friendsDTO.friends().id(), id).orElseThrow(() -> new FriendsNotFoundException("Friend link not found"));
            links.add(new FriendsLinkDTO(friendsDTO, new PermissionDTO(friendsDTO.permission().id(),
                    friendsDTO.permission().name(),
                    friendsDTO.permission().description()), friendLink.getPermission().getName()));
        }

        return links;
    }

    /**
     * Create a friend link between two users.
     * @param sendUserId user id of the user who wants to add a friend.
     * @param code code of the friend to add.
     * @return the friend link.
     * @throws UserNotFoundException if the user is not found.
     * @throws FriendsUniqueException if the friend link already exists.
     * @throws FriendsHimselfException if the user tries to add himself as a friend.
     * @throws FriendsNotFoundException if the friend is not found.
     */
    public FriendsLinkDTO createLinkFriends(Integer sendUserId, String code) throws UserNotFoundException, FriendsUniqueException, FriendsHimselfException, FriendsNotFoundException {
        User sendUser = getUserById(sendUserId);
        appLogger.trace(sendUser, "[FriendsService] Début de l'ajout d'amis (Code: " + code +")");
        User receiveUser = userRepository.findByCode(code).orElseThrow(() -> {
            appLogger.warn(sendUser, "Code d'ami introuvable : " + code);
            return new FriendsNotFoundException("Code d'ami introuvable : " + code);
        });

        if (sendUser.getId() == receiveUser.getId()) {
            appLogger.warn(sendUser, "L'utilisateur a tenté de s'ajouter lui-même comme ami.");
            throw new FriendsHimselfException("Vous ne pouvez pas vous ajouter vous-même en tant qu'amis.");
        }

        if (hasFriendsRepository.existsByUserIdAndFriendId(receiveUser.getId(), sendUser.getId())) {
            appLogger.warn(sendUser, "Une relation d'amitié existe déjà entre " + sendUser.getFullname() + " et " + receiveUser.getFullname());
            throw new FriendsUniqueException("Cette personne figure déjà dans votre liste d'amis.");
        }

        Permission permission = permissionRepository.getReferenceById(1);
        HasFriends friendsLinkSend = new HasFriends(sendUser, receiveUser, permission);
        HasFriends friendsLinkReceive = new HasFriends(receiveUser, sendUser, permission);
        hasFriendsRepository.save(friendsLinkSend);
        hasFriendsRepository.save(friendsLinkReceive);
        appLogger.trace(sendUser, "[FriendsService] Fin de l'ajout d'amis (Code: " + code +")");
        appLogger.info(sendUser, "L'utilisateur " + sendUser.getFullname() + " a ajouté " + receiveUser.getFullname() + " en ami");
        return new FriendsLinkDTO(FriendsMapper.toDto(friendsLinkSend), new PermissionDTO(permission.getId(), permission.getName(), permission.getDescription()), friendsLinkReceive.getPermission().getName());
    }

    /**
     * Update the permission of a friend.
     * @param sendUserId user id of the user who wants to update the permission.
     * @param receiveUserId user id of the friend to update the permission.
     * @param name the new permission.
     * @return the updated friend link.
     * @throws UserNotFoundException if the user is not found.
     * @throws FriendsNotFoundException if the friend link is not found.
     * @throws PermissionNotFoundException if the permission is not found.
     */
    public FriendsLinkDTO updatePermission(Integer sendUserId, Integer receiveUserId, String name) throws UserNotFoundException, FriendsNotFoundException, PermissionNotFoundException {
            User user = getUserById(sendUserId);
            User receiveUser = getUserById(receiveUserId);
            appLogger.trace(user, "[FriendsService] Début de la modification de la permission pour " + receiveUser.getFullname());
            HasFriends friendsLink = hasFriendsRepository.findByUserIdAndFriendId(sendUserId, receiveUserId).orElseThrow(() -> new FriendsNotFoundException("Lien d'amitié introuvable"));
            Permission permission = permissionRepository.findByName(name).orElseThrow(() -> new PermissionNotFoundException("Permission non trouvée"));
            friendsLink.setPermission(permission);
            HasFriends userFriendLink = hasFriendsRepository.save(friendsLink);
            appLogger.trace(user, "[FriendsService] Fin de la modification de la permission pour " + receiveUser.getFullname());
            appLogger.info(user, "La permission a été mise à jour avec succès pour l'utilisateur pour " + receiveUser.getFullname());
            HasFriends friendLink = hasFriendsRepository.findByUserIdAndFriendId(receiveUserId, sendUserId).orElseThrow(() -> new FriendsNotFoundException("Friend link not found"));
            return new FriendsLinkDTO(FriendsMapper.toDto(userFriendLink), new PermissionDTO(permission.getId(), permission.getName(), permission.getDescription()), friendLink.getPermission().getName());
    }

    /**
     * Delete a friend from the user's friend list.
     * @param id user id who wants to delete a friend.
     * @param friendId friend id to delete.
     * @return the deleted friend link.
     * @throws UserNotFoundException if the user is not found.
     * @throws FriendsNotFoundException if the friend link is not found.
     */
    public FriendsLinkDTO deleteFriend(int id, int friendId) throws UserNotFoundException, FriendsNotFoundException {
            User user = getUserById(id);
            User receiveUser = getUserById(friendId);
            appLogger.trace(user, "[FriendsService] Début de la suppression de l'ami " + receiveUser.getFullname());
            HasFriends friendsLink = hasFriendsRepository.findByUserIdAndFriendId(id, friendId).orElseThrow(() -> new FriendsNotFoundException("Friend link not found"));
            HasFriends friendsLinkReverse = hasFriendsRepository.findByUserIdAndFriendId(friendId, id).orElseThrow(() -> new FriendsNotFoundException("Friend link not found"));
            hasFriendsRepository.delete(friendsLink);
            hasFriendsRepository.delete(friendsLinkReverse);
            appLogger.trace(user, "[FriendsService]  Ami " + receiveUser.getFullname() + " supprimé");
            appLogger.info(user, "L'utilisateur a supprimé " + receiveUser.getFullname() + " de ces amis");
            return new FriendsLinkDTO(FriendsMapper.toDto(friendsLink), new PermissionDTO(friendsLink.getPermission().getId(), friendsLink.getPermission().getName(), friendsLink.getPermission().getDescription()), friendsLinkReverse.getPermission().getName());
    }

    /**
     * Check if the user is authorized to access the friend's information.
     * @param userId user id who wants to access the friend's information
     * @param friendId friend id whose information is to be accessed
     * @return true if the user is authorized to access the friend's information, false otherwise
     * @throws FriendsNotFoundException if the friend link is not found
     */
    public boolean isAuthorized(int userId, int friendId) throws FriendsNotFoundException {
        HasFriends friendsLink = hasFriendsRepository.findByUserIdAndFriendId(friendId, userId)
                .orElseThrow(() -> new FriendsNotFoundException("Friend link not found"));
        return friendsLink.getPermission().getName().equals("read")
                || friendsLink.getPermission().getName().equals("edit");
    }
}
