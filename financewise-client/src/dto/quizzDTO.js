class quizzDTO {
    constructor({id = 0, title = "---", resources = []} = {}) {
        this.id = id;
        this.title = title;
        this.resources = resources;
    }

    getQuestions() {
        return this.resources;
    }
}

export default quizzDTO;