class StatDTO {

    constructor({depenseAmount = 0, depenseCount = 0, ecoCount = 0, ecoAmount = 0, goalCount = 0, goalPourcent = 0, investAmount = 0, investCount = 0} = {}) {
        this.depenseAmount = depenseAmount;
        this.depenseCount = depenseCount;
        this.ecoCount = ecoCount;
        this.ecoAmount = ecoAmount;
        this.goalCount = goalCount;
        this.goalPourcent = goalPourcent;
        this.investAmount = investAmount;
        this.investCount = investCount;
    }

}

export default StatDTO;