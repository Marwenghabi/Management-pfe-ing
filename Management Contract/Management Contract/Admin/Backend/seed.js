// Crée (ou met à jour) les comptes internes : legal et admin.
// Usage : SEED_LEGAL_PASSWORD=... SEED_ADMIN_PASSWORD=... node seed.js
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const { User } = require('./models/user')

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/ManagementContract'
const accounts = [
    { username: 'legal', role: 'legal', password: process.env.SEED_LEGAL_PASSWORD },
    { username: 'admin', role: 'admin', password: process.env.SEED_ADMIN_PASSWORD }
]

;(async () => {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    for (const a of accounts) {
        if (!a.password || a.password.length < 6) { console.log('skip ' + a.username + ' (password env missing or too short)'); continue }
        await User.updateOne({ username: a.username }, { ...a, password: await bcrypt.hash(a.password, 10) }, { upsert: true })
        console.log('ok ' + a.username)
    }
    await mongoose.disconnect()
})().catch(e => { console.error(e.message); process.exit(1) })
