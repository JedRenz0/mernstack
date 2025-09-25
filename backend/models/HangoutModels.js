const mongoose = require('mongoose')
const Schema = mongoose.Schema

const hangoutSchema = new Schema({

    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    load:{
        type: Number,
        required: true
    }

},{timestamps: true})

module.exports = mongoose.model('Hangout', hangoutSchema)

