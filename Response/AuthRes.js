class AuthResponse {
    constructor(data, token) {
        this.success = true;
        this.token = token;
        this.user = {
            id: data._id,
            name: data.fullName,
            email: data.email,
        }
    }
}

module.exports = AuthResponse;