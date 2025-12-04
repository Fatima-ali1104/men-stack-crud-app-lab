const mongoose = require('mongoose')

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },

  doesGrowInBahrain: Boolean,

  growingSeason: {type:String,
    enum:['winter','summer','spring','autumn']
  }
})

const Plant = mongoose.model('Plant', plantSchema)
module.exports = Plant
