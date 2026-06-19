const errorHandler = (err, req, res, next) => {
    if (!err) {
        return next();
    }

    const statusCode = err.statusCode || err.status || 500;
    const message = err.message || "Internal server error occurred";

    return res.status(statusCode).json({
        success: false,
        message,
    });
};

module.exports = errorHandler;
