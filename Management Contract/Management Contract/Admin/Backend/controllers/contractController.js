const express = require('express')
const { Contract } = require('../models/contract')
const { User } = require('../models/user')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth)

// Transitions autorisées : [statut courant][action] -> { to, roles }
const TRANSITIONS = {
    draft: { submit: { to: 'pending_provider', roles: ['client'] } },
    pending_provider: {
        accept: { to: 'pending_legal', roles: ['fournisseur'] },
        reject: { to: 'rejected', roles: ['fournisseur'] }
    },
    pending_legal: {
        accept: { to: 'signed', roles: ['legal'] },
        reject: { to: 'rejected', roles: ['legal'] }
    },
    signed: { dispute: { to: 'disputed', roles: ['client', 'fournisseur'] } }
}

function visibleFilter(user) {
    if (user.role === 'client') return { client: user.id }
    if (user.role === 'fournisseur') return { provider: user.id, status: { $ne: 'draft' } } // jamais les brouillons du client
    if (user.role === 'legal') return { status: { $in: ['pending_legal', 'signed', 'rejected', 'disputed'] } }
    return {}
}

router.get('/providers', requireRole('client', 'admin'), async (req, res, next) => {
    try { res.send(await User.find({ role: 'fournisseur' }).select('username')) } catch (e) { next(e) }
})

router.get('/', async (req, res, next) => {
    try {
        res.send(await Contract.find(visibleFilter(req.user)).populate('client provider', 'username').sort('-createdAt'))
    } catch (e) { next(e) }
})

router.post('/', requireRole('client'), async (req, res, next) => {
    try {
        const { title, description, provider } = req.body
        if (!title) return res.status(400).send({ message: 'title is required' })
        const contract = await Contract.create({
            title, description, provider, client: req.user.id,
            history: [{ status: 'draft', by: req.user.id }]
        })
        res.status(201).send(contract)
    } catch (e) { next(e) }
})

router.put('/:id', requireRole('client'), async (req, res, next) => {
    try {
        const contract = await Contract.findOne({ _id: req.params.id, client: req.user.id })
        if (!contract) return res.status(404).send({ message: 'Contract not found' })
        if (contract.status !== 'draft') return res.status(409).send({ message: 'Only drafts can be edited' })
        const { title, description, provider } = req.body
        Object.assign(contract, { title: title || contract.title, description, provider })
        res.send(await contract.save())
    } catch (e) { next(e) }
})

router.delete('/:id', requireRole('client'), async (req, res, next) => {
    try {
        const contract = await Contract.findOne({ _id: req.params.id, client: req.user.id })
        if (!contract) return res.status(404).send({ message: 'Contract not found' })
        if (contract.status !== 'draft') return res.status(409).send({ message: 'Only drafts can be deleted' })
        await contract.remove()
        res.status(204).end()
    } catch (e) { next(e) }
})

// POST /Contract/:id/:action  (submit | accept | reject | dispute)
router.post('/:id/:action', async (req, res, next) => {
    try {
        const contract = await Contract.findOne({ _id: req.params.id, ...visibleFilter(req.user) })
        if (!contract) return res.status(404).send({ message: 'Contract not found' })
        const rule = (TRANSITIONS[contract.status] || {})[req.params.action]
        if (!rule) return res.status(409).send({ message: `Action ${req.params.action} impossible from ${contract.status}` })
        if (!rule.roles.includes(req.user.role)) return res.status(403).send({ message: 'Forbidden for role ' + req.user.role })
        if (req.params.action === 'submit' && !contract.provider) {
            return res.status(400).send({ message: 'Choose a provider before submitting' })
        }
        contract.status = rule.to
        contract.history.push({ status: rule.to, by: req.user.id, comment: req.body.comment })
        res.send(await contract.save())
    } catch (e) { next(e) }
})

module.exports = router
