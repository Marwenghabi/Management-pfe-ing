const express = require('express')
var router = express.Router()
var ObejectID = require('mongoose').Types.ObjectId

var { Template } = require('../models/template')

router.get('/', (req, res) => {
    Template.find((err, docs) => {
        if (!err) res.send(docs)
        else Console.log('Error while retrieving all records :' + JSON.stringify(err, undefined, 2))

    })
})
router.post('/', (req, res) => {
    var newRecord = new Template({
        title: req.body.title,
        Description: req.body.Description

    })
    newRecord.save((err, docs) => {
        if (!err) res.send(docs)
        else console.log('error while creating newrecord:' + JSON.stringify(err, undefined, 2))
    })
})
router.put('/:id', (req, res) => {
    if (!ObejectID.isValid(req.params.id))
        return res.status(400).send('no record with given id :' + req.params.id)
    var updateRecord = {
        title: req.body.title,
        Description: req.body.Description

    }
    Template.findByIdAndUpdate(req.params.id, { $set: updateRecord },{new:true}, (err, docs) => {
        if (!err) res.send(docs)
        else console.log('error while updating a record :' + JSON.stringify(err, undefined, 2))

    })
})
router.delete('/:id', (req, res) => {
    if (!ObejectID.isValid(req.params.id))
        return res.status(400).send('no record with given id :' + req.params.id)
    Template.findByIdAndRemove(req.params.id, (err, docs) => {
        if (!err) res.send(docs)
        else console.log('error while deleting a record :' + JSON.stringify(err, undefined, 2))
    })
})


module.exports = router
