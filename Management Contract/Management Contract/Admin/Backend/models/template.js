const mongoose = require('mongoose')

const templateSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    Description: { type: String, default: '' },
    category: { type: String, default: 'General', trim: true },
    published: { type: Boolean, default: false }
}, { timestamps: true })

const Template = mongoose.model('Template', templateSchema, 'Template')
module.exports = { Template }
