class QuizzResultDTO {
    constructor({idQuizz = 0, idUser = 0, score = 0} = {}) {
        this.idQuizz = idQuizz
        this.idUser = idUser
        this.score = score
    }
}

export default QuizzResultDTO