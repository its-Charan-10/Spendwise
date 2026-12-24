const errorMiddleware = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";

    // Duplicate unique field
    if (err.code === 11000) {
        statusCode = 409;
        message = "This record already exists";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // Never expose internal error details to clients
    if (statusCode >= 500) {
        console.error(err);
        message = "Internal server error";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorMiddleware;