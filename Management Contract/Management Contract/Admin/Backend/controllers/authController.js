const express = require('express')
const bcrypt = require('bcryptjs')
const { User, ROLES } = require('../models/user')
const { sign, requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

// Inscription publique : uniquement client / fournisseur (legal et admin sont créés par un admin)
router.post('/register', async (req, res, next) => {
    try {
        const { username, password, email, role } = req.body
        if (!username || !password || password.length < 6) {
            return res.status(400).send({ message: 'username and password (min 6 chars) are required' })
        }
        if (!['client', 'fournisseur'].includes(role)) {
            return res.status(400).send({ message: 'role must be client or fournisseur' })
        }
        if (await User.findOne({ username })) return res.status(409).send({ message: 'Username already used' })
        const user = await User.create({ username, email, role, password: await bcrypt.hash(password, 10) })
        res.status(201).send({ token: sign(user), user: { id: user._id, username, role } })
    } catch (e) { next(e) }
})

router.post('/login', async (req, res, next) => {
    try {
        const { username, password } = req.body
        const user = await User.findOne({ username }).select('+password')
        if (!user || !(await bcrypt.compare(password || '', user.password))) {
            return res.status(401).send({ message: 'Invalid credentials' })
        }
        res.send({ token: sign(user), user: { id: user._id, username: user.username, role: user.role } })
    } catch (e) { next(e) }
})

// Liste des utilisateurs (sans mot de passe) : admin uniquement
router.get('/users', requireAuth, requireRole('admin'), async (req, res, next) => {
    try { res.send(await User.find().select('username email role createdAt').sort('role username')) } catch (e) { next(e) }
})

router.get('/me', requireAuth, (req, res) => res.send({ user: req.user }))

module.exports = router
module.exports.ROLES = ROLES
