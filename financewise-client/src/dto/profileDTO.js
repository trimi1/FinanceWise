class profileDTO {
    constructor({id = "---", firstName = "---", lastName = "---", email = "---", code = "---"} = {}) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.code = code;
    }

    toString() {
        return `${this.firstName} ${this.lastName.toUpperCase()}`
    }
}

export default profileDTO;