const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    technologies: {
        type: [String],
        required: true
    },
    githubLink: {
        type: String
    },
    liveLink: {
        type: String
    },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/400x300?text=Project+Image'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Project', ProjectSchema);
