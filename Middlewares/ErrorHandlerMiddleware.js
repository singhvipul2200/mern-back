function ErrorHandler(err, req, res) {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors,
    });
}

module.exports = ErrorHandler;