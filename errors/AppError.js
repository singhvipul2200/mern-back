class AppError extends Error {
    constructor(message, statusCode, code, errors) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.code = code;
        this.errors = errors;
        this.isOperational = true;
    }
}

module.exports = AppError;