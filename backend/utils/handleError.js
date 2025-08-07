class HandleError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);

    Object.setPrototypeOf(this, HandleError.prototype);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = "Bad Request", details = null) {
    return new HandleError(message, 400, details);
  }

  static unauthorized(message = "Unauthorized", details = null) {
    return new HandleError(message, 401, details);
  }

  static forbidden(message = "Forbidden", details = null) {
    return new HandleError(message, 403, details);
  }

  static notFound(message = "Resource Not Found", details = null) {
    return new HandleError(message, 404, details);
  }

  static conflict(message = "Conflict", details = null) {
    return new HandleError(message, 409, details);
  }

  static internal(message = "Internal Server Error", details = null) {
    return new HandleError(message, 500, details);
  }

  toJSON() {
    return {
      success: false,
      message: this.message,
      statusCode: this.statusCode,
      status: this.status,
      ...(this.details && { details: this.details }),
      ...(process.env.NODE_ENV === "development" && { stack: this.stack }),
    };
  }
}

export default HandleError;
