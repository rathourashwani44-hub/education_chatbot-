// Express 4 does not catch rejected promises from async handlers. Wrapping them forwards
// the error to the error middleware instead of leaving an unhandled rejection.
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
