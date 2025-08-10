import HandleError from "../utils/handleError.js";

export default (err, req, res, next) => {
  if (!(err instanceof HandleError)) {
    err = new HandleError(
      err.message || "Internal Server Error",
      err.statusCode || 500
    );
  }

  console.error(err);

  res.status(err.statusCode).json(err.toJSON());
};
