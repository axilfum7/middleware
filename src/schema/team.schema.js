import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true
    },
    level: {
        type: String,
        enum: ['junior', 'middle', 'senior'],
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'wait', 'finished'],
        required: true
    }
}, {
    versionKey: false,
    timestamps: true
});

export default mongoose.model('Team', teamSchema);
