class AlertDTO {
    constructor({categoryName = "", categoryMontant = 0, depenseTot = 0} = {}) {
        this.categoryName = categoryName
        this.categoryMontant = categoryMontant
        this.depenseTot = depenseTot
    }
}

export default AlertDTO