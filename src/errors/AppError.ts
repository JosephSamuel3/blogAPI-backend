abstract class AppError extends Error {
    abstract readonly statusCode: number;

    constructor(message: string) {
        super(message);
        this.name = this.constructor.name;
    }
}

class BadRequestError extends AppError {
    readonly statusCode = 400;
}

class UnauthorizedError extends AppError {
    readonly statusCode = 401;
}

class ForbiddenError extends AppError {
    readonly statusCode = 403;
}

class NotFoundError extends AppError {
    readonly statusCode = 404;
}

class ConflictError extends AppError {
    readonly statusCode = 409;
}

export {
    AppError,
    BadRequestError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
    ConflictError,
};
