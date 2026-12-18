const express = require('express')
const ObjectID = require('mongoose').Types.ObjectId
const { Template } = require('../models/template')

const router = express.Router()

const pick = body => {
    const fields = {}
    ;['title', 'Description', 'category', 'published'].forEach(key => {
        if (body[key] !== undefined) fields[key] = body[key]
    })
    return fields
}

const checkId = (req, res, next) => {
    if (!ObjectID.isValid(req.params.id))
        return res.status(400).send({ message: 'no record with given id : ' + req.params.id })
    next()
}

const fail = res => err => {
    console.error(err)
    res.status(err.name === 'ValidationError' ? 400 : 500).send({ message: err.message })
}

router.get('/', (req, res) => {
    Template.find().sort({ createdAt: -1 }).then(docs => res.send(docs)).catch(fail(res))
})

router.get('/:id', checkId, (req, res) => {
    Template.findById(req.params.id)
        .then(doc => (doc ? res.send(doc) : res.status(404).send({ message: 'Template not found' })))
        .catch(fail(res))
})

router.post('/', (req, res) => {
    new Template(pick(req.body)).save().then(doc => res.status(201).send(doc)).catch(fail(res))
})

router.put('/:id', checkId, (req, res) => {
    Template.findByIdAndUpdate(req.params.id, { $set: pick(req.body) }, { new: true, runValidators: true })
        .then(doc => (doc ? res.send(doc) : res.status(404).send({ message: 'Template not found' })))
        .catch(fail(res))
})

router.delete('/:id', checkId, (req, res) => {
    Template.findByIdAndRemove(req.params.id)
        .then(doc => (doc ? res.send(doc) : res.status(404).send({ message: 'Template not found' })))
        .catch(fail(res))
})

module.exports = router
