require('./db')
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const templateRouter = require('./controllers/templateController')

const PORT = process.env.PORT || 4000
const ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000'

const app = express()
app.use(bodyParser.json({ limit: '5mb' }))
// l'origine ne doit pas se terminer par "/" sinon le navigateur refuse la requête CORS
app.use(cors({ origin: ORIGIN }))

app.use('/Template', templateRouter)

app.use((req, res) => res.status(404).send({ message: 'Route not found' }))
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).send({ message: 'Internal server error' })
})

app.listen(PORT, () => console.log('Server started at : ' + PORT))
