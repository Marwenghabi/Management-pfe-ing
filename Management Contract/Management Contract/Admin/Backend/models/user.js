const mongoose = require('mongoose')

const ROLES = ['admin', 'client', 'legal', 'fournisseur']

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, required: true }
}, { timestamps: true })

const User = mongoose.model('User', userSchema, 'User')
module.exports = { User, ROLES }
