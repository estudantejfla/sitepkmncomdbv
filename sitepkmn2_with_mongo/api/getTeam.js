import {connectDB} from "./connect";
import Team from "./teamModel";
export default async function handler(req,res){
 try{
  await connectDB();
  const {username}=req.query;
  const team=await Team.findOne({username});
  res.status(200).json({team});
 }catch(e){res.status(500).json({error:e.toString()})}
}