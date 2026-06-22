const {AccountCreationRepository} = require("../Repositories/AccountCreationRepository");

class AccountCreationService {
    async getAccounts(params) {
        return await AccountCreationRepository.findAndCountAll(params);
    }

    async getAccountById(id) {
        const account = await AccountCreationRepository.findById(id);
        if (!account) {
            throw new Error("Student account not found");
        }
        return account;
    }

    async getStats() {
        return await AccountCreationRepository.getStats();
    }
}

module.exports = new AccountCreationService();
