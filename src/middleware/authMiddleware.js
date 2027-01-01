import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Access token is required',
    });
  }

  const accessToken = authorization.slice('Bearer '.length);

  try {
    const payload = jwt.verify(accessToken, process.env.JWT_SECRET);
    req.user = {
      id: payload.userId,
      email: payload.email,
      role: payload.role,
    };
    return next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired access token',
    });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      message: 'Forbidden',
    });
  }

  return next();
};

export default authMiddleware;
