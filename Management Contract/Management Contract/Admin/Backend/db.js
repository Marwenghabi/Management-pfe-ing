const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/ManagementContract', { useNewUrlParser: true ,useUnifiedTopology:true },
    err => {
        if (!err)
            console.log('Mongodb connect succeeded.')
        else
            console.log('error while connecting Mongodb : ' + JSON.stringify(err, undefined, 2))
    })