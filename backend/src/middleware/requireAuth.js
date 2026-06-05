import jwt from "jsonwebtoken";

async function requireAuth(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    res.status(401).redirect("/login");
    return;
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (err) {
    console.error("Token verification error: ", err);
  }
}

export { requireAuth };
