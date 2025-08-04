const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  influencerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  imageUrl: String,
  caption: String,
  price: Number,
  likes: { type: Number, default: 0 }
}, { 
  timestamps: true // This adds createdAt and updatedAt automatically
});

module.exports = mongoose.model('Post', postSchema);