const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET || 'dev-only-secret-change-me'

function sign(user) {
    return jwt.sign({ id: user._id, role: user.role, username: user.username }, SECRET, { expiresIn: '8h' })
}

function requireAuth(req, res, next) {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).send({ message: 'Authentication required' })
    try {
        req.user = jwt.verify(token, SECRET)
        next()
    } catch (e) {
        res.status(401).send({ message: 'Invalid or expired token' })
    }
}

const requireRole = (...roles) => (req, res, next) =>
    roles.includes(req.user.role) ? next() : res.status(403).send({ message: 'Forbidden for role ' + req.user.role })

module.exports = { sign, requireAuth, requireRole }
