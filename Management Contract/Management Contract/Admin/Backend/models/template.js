const mongoose =require('mongoose')

var Template =mongoose.model('Template',
{

    title:{type:String},
    Description :{type:String},
},'Template')
module.exports={ Template}