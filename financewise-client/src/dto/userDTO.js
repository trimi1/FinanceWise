class UserDTO {
    constructor({firstName = "---", lastName = "---", id = -1, email = "---"} = {}) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.id = id;
        this.email = email;
    }

    toString() {
        return `${this.firstName} ${this.lastName.toUpperCase()}`
    }

}

export default UserDTO