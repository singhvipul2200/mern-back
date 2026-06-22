class AuthResponse {
    constructor(data, token, role) {
        this.success = true;
        this.token = token;
        this.role = role;
        this.user = {
            id: data._id,
            name: data.name,
            email: data.email,
        }
    }
}

module.exports = AuthResponse;