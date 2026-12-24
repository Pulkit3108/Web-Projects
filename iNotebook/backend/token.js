const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;
if (!secret || Buffer.byteLength(secret) < 32) {
  throw new Error("Set JWT_SECRET to a random value of at least 32 bytes.");
}

exports.issue = (id) => jwt.sign({ user: { id } }, secret, {
  algorithm: "HS256",
  expiresIn: "1h",
});

exports.verify = (token) => {
  const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
  if (!payload.user || typeof payload.user.id !== "string" || !payload.user.id) {
    throw new Error("Invalid session");
  }
  return payload.user;
};
