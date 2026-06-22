function ErrorHandler(err, req, res, next) {
    if (!err) next();

    console.log("Error", err);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors,
        code: err.code || "INTERNAL_SERVER_ERROR",
    });
}

module.exports = ErrorHandler;