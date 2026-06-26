function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors || undefined,
        code: err.code || "INTERNAL_SERVER_ERROR",
    });
}

module.exports = errorHandler;
