class GoalsDTO {
    constructor({id = -1, name = "", amount = 0.0, currency = "", deadline = new Date(), recommendation = ""} = {}) {
        this.id = id;
        this.name = name;
        this.amount = amount;
        this.currency = currency;
        this.deadline = deadline;
        this.recommendation = recommendation;
    }

    setProperty(property, value) {
        switch (property) {
            case 'name':
                this[property] = value;
                break;
            case 'amount':
                this[property] = Number(value);
                break;
            case 'currency':
                this[property] = value;
                break;
            case 'recommendation':
                this[property] = value;
                break;
            case 'deadline':
                this[property] = new Date(value);
                break;
            default:
                console.error(`Propriété non reconnue : ${property}`);
        }
    }
}

export default GoalsDTO