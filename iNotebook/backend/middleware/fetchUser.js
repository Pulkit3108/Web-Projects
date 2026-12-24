const { verify } = require("../token");

module.exports = (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) return res.status(401).send("Missing session.");
  try {
    req.user = verify(token);
  } catch {
    return res.status(401).send("Invalid or expired session.");
  }
  next();
};
