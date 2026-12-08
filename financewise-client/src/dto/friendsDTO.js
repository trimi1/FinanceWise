import ProfileDTO from "./profileDTO.js";

class FriendsDTO {
    constructor({friends = new ProfileDTO(), permissionName = "---", permissionDesc = "---", permissionFriend = "---", permissionReverse = "---"} = {}) {
        this.friends = new ProfileDTO(friends);
        this.permissionName = permissionName;
        this.permissionDesc = permissionDesc;
        this.permissionFriend = permissionFriend;
        this.permissionReverse = permissionReverse
    }
}

export default FriendsDTO;