import React, { useEffect, useState } from "react";
import FriendsDTO from "../dto/friendsDTO.js";
import { Link } from "react-router-dom";
import { changeFriendPermission, getFriends, createFriendLink, removeFriend } from "../store/friendsStore.js";
import { useObservableState, useStore } from "../store/observableStore.jsx";

function ProfileFriendsList() {
    const NONE_PERMISSION = "none";
    const EDIT_PERMISSION = "edit";
    const READ_PERMISSION = "read";

    const [allFriends, setAllFriends] = useState([]);
    const [viewFriends, setViewFriends] = useState([]);
    const [friendName, setFriendName] = useState("");

    let store = useStore();
    let isHidden = useObservableState((state) => state.isSectionHidden);
    let nameForFilter = useObservableState((state) => state.friendFilterName);
    let code = useObservableState((state) => state.code);

    useEffect(() => {
        if(nameForFilter === "") {
            setViewFriends(allFriends);
        }
        
        if (nameForFilter) {
            setFriendName(nameForFilter);
            const filtered = allFriends.filter(friend =>
                friend.friends.toString().toLowerCase().includes(nameForFilter.toLowerCase())
            );

            viewFriends(filtered);
        }

        if(code !== "" && code !== undefined) {
            addFriend(code);
            store.setState({code: ""});
        }

        if(allFriends) {/* Synchro */}
        if(viewFriends) {/* Synchro */}


    }, [nameForFilter, code, allFriends, viewFriends]);

    useEffect(() => {
        getFriends(localStorage.getItem("IDUSER"))
            .then(array => {
                let friendsTab = array.map(f => new FriendsDTO({
                    friends: f.user.friends,
                    permissionName: f.user.permission.name,
                    permissionDesc: f.user.permission.description,
                    permissionFriend: f.permissionFriend,
                    permissionReverse: f.permissionReverse
                }));
                setAllFriends(friendsTab);
                setViewFriends(friendsTab);
            });
    }, []);

    function addFriend(code) {
        createFriendLink(localStorage.getItem("IDUSER"), code)
        .then(response => {
            if (!response.ok) {
                const errorMessages = {
                    400: "Erreur 400 : La requête est invalide.",
                    403: "Erreur 403 : La requête est interdite.",
                    404: `Erreur 404 : La personne est introuvable avec le code : ${code}.`,
                };
                const errorMessage = errorMessages[response.status] || "Erreur : Une erreur interne s'est produite.";
                throw new Error(errorMessage);
            }
            return response.json();
        })
        .then(response => {
            let addedFriendLink =  new FriendsDTO({
                friends: response.user.friends,
                permissionName: response.user.permission.name,
                permissionDesc: response.user.permission.description,
                permissionFriend: response.permissionFriend,
                permissionReverse: response.permissionReverse
            });

            setAllFriends([...allFriends, addedFriendLink]);
            setViewFriends([addedFriendLink, ...viewFriends]);
        
        }).catch(error => store.setState({ errorProfilePage: error.message })); 
    }

    function editPermission(e, friendId, permission) {
        changeFriendPermission(localStorage.getItem("IDUSER"), friendId, permission)
        .then(response => {
            let updatedFriendLink =  new FriendsDTO({
                friends: response.user.friends,
                permissionName: response.user.permission.name,
                permissionDesc: response.user.permission.description,
                permissionFriend: response.permissionFriend,
                permissionReverse: response.permissionReverse
            });

            let index = allFriends.findIndex((friend) => friend.friends.id === updatedFriendLink.friends.id);
            if (index !== -1) {
                let updatedAllFriends = [
                  ...allFriends.slice(0, index),
                  updatedFriendLink,
                  ...allFriends.slice(index + 1),
                ];
          
                setAllFriends(updatedAllFriends);
                setViewFriends(updatedAllFriends);
            }
        }).catch(error => console.log(error.message)); 
    }

    function deleteFriend(friend) {
        removeFriend(localStorage.getItem("IDUSER"), friend.id)
        .then(response => {
            let updatedFriendLink =  new FriendsDTO({
                friends: response.user.friends,
                permissionName: response.user.permission.name,
                permissionDesc: response.user.permission.description,
                permissionFriend: response.permissionFriend,
                permissionReverse: response.permissionReverse
            });

            setAllFriends(allFriends.filter((friend) => friend.friends.id !== updatedFriendLink.friends.id));
            setViewFriends(viewFriends.filter((friend) => friend.friends.id !== updatedFriendLink.friends.id));
        
        });
    }
    
    return (
        <article className="box-profile bg-white-light">
            <h2 className="text-black">Mes amis</h2>
            <div className="container-table-friends">
            <table>
                <thead>
                <tr>
                    <th>Ami</th>
                    <th>Permissions</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {viewFriends.map(friend => (
                    <tr key={friend.friends.id}>
                        {friend.permissionReverse === "none" ? (
                            <td data-label="Nom">{friend.friends.toString()}</td>
                        ) : (
                            <td data-label="Nom">
                                <Link
                                    to={`/depenses/${friend.friends.id}/${friend.permissionReverse}`}
                                    state={{ accessedFromLink: true, hidden: isHidden ? "none" : "" }}
                                >
                                    {friend.friends.toString()}
                                </Link>
                            </td>
                        )}
                        <td className="mtp-btn" data-label="Gestion">
                            <button
                                value={READ_PERMISSION}
                                onClick={(e) => editPermission(e, friend.friends.id, READ_PERMISSION)}
                                className={`usefull-button`}
                            >
                                <i className={`bx bxs-show ${friend.permissionName === READ_PERMISSION ? "active" : "text-black"}`}></i>
                            </button>
                            <button
                                value={EDIT_PERMISSION}
                                onClick={(e) => editPermission(e, friend.friends.id, EDIT_PERMISSION)}
                                className={`usefull-button`}
                            >
                                 <i className={`bx bxs-edit ${friend.permissionName === EDIT_PERMISSION ? "active" : "text-black"}`}></i>
                            </button>
                            <button
                                value={NONE_PERMISSION}
                                onClick={(e) => editPermission(e, friend.friends.id, NONE_PERMISSION)}
                                className={`usefull-button`}
                            >
                               <i className={`bx bxs-hide ${friend.permissionName === NONE_PERMISSION ? "active" : "text-black"}`}></i>
                            </button>
                        </td>
                        <td>
                            <i className='bx bx-x img-action text-red-light' onClick={(e) => deleteFriend(friend.friends)}></i>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </article>
    );
}

export default ProfileFriendsList;
