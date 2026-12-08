import UserDTO from "./userDTO.js";

class LogDTO {

    constructor({date = new Date(), action = "---", level = "---", user = new UserDTO()} = {}) {
        this.date = date;
        this.action = action;
        this.level = level;
        this.user = new UserDTO(user);
    }

    format() {
        if(this.user.id === -1) {
            return `[${this.formatDate(this.date)}][SERVER][${this.level}]${this.action}`
        } else {
            return `[${this.formatDate(this.date)}][${this.user.toString()}][${this.level}]${this.action}`
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
    }

}

export default LogDTO