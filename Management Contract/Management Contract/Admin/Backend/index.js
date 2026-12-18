require('./db')
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const templateRouter = require('./controllers/templateController')
const authRouter = require('./controllers/authController')
const contractRouter = require('./controllers/contractController')

const PORT = process.env.PORT || 4000
// plusieurs origines possibles (Admin + client + legal + fournisseur), séparées par des virgules
const ORIGIN = (process.env.CLIENT_ORIGIN || 'http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003').split(',')

const app = express()
app.use(bodyParser.json({ limit: '5mb' }))
// l'origine ne doit pas se terminer par "/" sinon le navigateur refuse la requÃªte CORS
app.use(cors({ origin: ORIGIN }))

app.use('/Template', templateRouter)
app.use('/auth', authRouter)
app.use('/Contract', contractRouter)

app.use((req, res) => res.status(404).send({ message: 'Route not found' }))
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).send({ message: 'Internal server error' })
})

app.listen(PORT, () => console.log('Server started at : ' + PORT))
