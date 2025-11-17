import mongoose from "mongoose";
const TeamSchema=new mongoose.Schema({username:String,pokemon:Object},{timestamps:true});
export default mongoose.models.Team||mongoose.model("Team",TeamSchema);