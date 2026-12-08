class CategoryDTO {
    constructor({id = -1, name = "---", maximumAmount = 0, currency = "---"} = {}) {
        this.id = id;
        this.name = name;
        this.maximumAmount = maximumAmount;
        this.currency = currency;
    }

    setProperty(property, value) {
        switch (property) {
            case 'name':
                this[property] = value;
                break;
            case 'maximumAmount':
                this[property] = Number(value);
                break;
            case 'currency':
                this[property] = value;
                break;
            default:
                console.error(`Propriété non reconnue : ${property}`);
        }
    }
}

export default CategoryDTO;