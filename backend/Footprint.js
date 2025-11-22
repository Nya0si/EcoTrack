import mongoose from "mongoose";

const footprintSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    category: {type: String, enum: ["transport", "energy", "diet", "shopping"]},
    amount: Number, 
    date: {type: Date, default: Date.now}
});

export default mongoose.model("Footprint", footprintSchema);