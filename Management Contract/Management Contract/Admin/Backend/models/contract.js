const mongoose = require('mongoose')

// Flux : draft -> pending_provider -> pending_legal -> signed | rejected ; disputed possible après signature
const STATUSES = ['draft', 'pending_provider', 'pending_legal', 'signed', 'rejected', 'disputed']

const historySchema = new mongoose.Schema({
    status: String,
    by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comment: String,
    at: { type: Date, default: Date.now }
}, { _id: false })

const contractSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: STATUSES, default: 'draft' },
    history: [historySchema]
}, { timestamps: true })

const Contract = mongoose.model('Contract', contractSchema, 'Contract')
module.exports = { Contract, STATUSES }
