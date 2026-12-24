import AppError from "../utils/AppError.js";

const validate = (schema, source = "body") => {
    return (req, res, next) => {
        const result = schema.safeParse(req[source]);

        if (!result.success) {
            const message = result.error.issues
                .map(issue => issue.message)
                .join(", ");

            return next(new AppError(message, 400));
        }

        if (source === "query") {
            req.validatedQuery = result.data;
        } else if (source === "params") {
            req.validatedParams = result.data;
        } else {
            req.body = result.data;
        }

        next();
    };
};

export default validate;