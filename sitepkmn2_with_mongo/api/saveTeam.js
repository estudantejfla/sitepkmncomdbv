import {connectDB} from "./connect";
import Team from "./teamModel";
export default async function handler(req,res){
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
 try{
  await connectDB();
  const {username,pokemon}=req.body;
  const team=await Team.findOneAndUpdate({username},{pokemon},{new:true,upsert:true});
  res.status(200).json({success:true,team});
 }catch(e){res.status(500).json({error:e.toString()})}
}