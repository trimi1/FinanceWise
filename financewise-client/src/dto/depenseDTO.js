import CategoryDTO from './categoryDTO.js';
import GoalsDTO from "./goalsDTO.js";

class DepenseDTO {
    constructor({id = -1, name = "---", amount = 0.0, currency = "---", date = new Date(), category = null, goal = null, idUser = null} = {}) {
        this.id = id;
        this.name = name;
        this.amount = amount;
        this.date = date;
        this.currency = currency;
        this.category = category === null ? null : new CategoryDTO(category);
        this.goal = goal === null ? null : new GoalsDTO(goal);
        this.idUser = idUser;
    }

    get getCategoryId() {
        return this.category === null ? "null" : this.category.id;
    }

    get getCategoryName() {
        return this.category === null ? "Catégorie non défini" : this.category.name;
    }

    get getGoalsId() {
        return this.goal === null ? "null" : this.goal.id;
    }

    get getGoalsName() {
        return this.goal === null ? "Objectif non défini": this.goal.name
    }

    setProperty(property, value) {
        switch(property) {
            case 'name':
                this[property] = value
                break;
            case 'amount':
                this[property] = Number(value)
                break;
            case 'currency' :
                this[property] = value;
                break;
            case 'date' :
                this[property] = new Date(value);
                break;
            case 'category' :
                this[property] = value;
                break;
            case 'goal':
                this[property] = value;
                break;
        }
    }
}

export default DepenseDTO;
