const mongoose = require('mongoose')

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/ManagementContract'

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, useFindAndModify: false })
    .then(() => console.log('Mongodb connect succeeded.'))
    .catch(err => console.error('error while connecting Mongodb : ' + err.message))
