//重定向

import URLRecord from "../models/urlRecordModel.js"


export const getOriginURL=async (req,res)=>{
   //获取查询参数,解构赋值
   const {URLCode}=req.params
   if(!URLCode){//判断urlCode是否存在
    return res.status(400).json({message:'urlCode is required'})
   }
  //如果输入了urlCode,在数据库中查询是否存在对应的record
  const urlRecord=await URLRecord.findOne({where:{URLCode}})
    if(!urlRecord){
      return res.status(404).json({
        message:"urlCode is not Found"
      })
    }
  return res.status(200).json({
    message:"Success",
    data: urlRecord.originURL
    
  })    
    
}