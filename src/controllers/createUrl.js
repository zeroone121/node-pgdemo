

//接口实现
import validator from 'validator'
import URLRecord from "../models/urlRecordModel.js"
import { generateshortURL } from "../utils/urlHelper.js"

//创建短链接的接口
export const createUrlRecord=async (req,res)=>{
    //解构赋值
    const {originURL,URLCode}=req.body

    //校验1:用户是否输入了originURL
    if(!originURL){
        return res.status(400).json({message:'originURL is required'})
    }
    //校验2:当前的url是否规范
    if(!validator.isURL(originURL)){
      return res.status(400).json({message:'Invalid origin URL'})
    }
    //校验当前源url是否已经存在
     const urlRecord=await URLRecord.findOne({where:{originURL}})
     if(urlRecord){
        return res.status(200).json({
            message:'Origin URL is already existed',data:urlRecord
        })
     }
     //如果用户输入了识别码
    if(URLCode){
        const urlRecord= await URLRecord.findOne({where:{URLCode}})
        if(urlRecord){
           return res.status(400).json({message:'URLCode is already existed,you have created it '}) 
        }
       //如果数据库中不存在当前的URLCode的记录
       const shortURL=await generateshortURL(URLCode)
        //将生成的数据存储在数据库中
     const createdUrlRecord=await URLRecord.create({
        id:Date.now(),
        originURL,
        shortURL,
        URLCode
       })
       //接口的返回值,返回给前端
       return res.status(201).json({
        message:'URL record created successfully',
        data:createdUrlRecord})
    }
     //如果用户没有输入识别码
     
     const shortURL=await generateshortURL();//生成短链接
     //生成url对象,并存储在数据库中
     const createdUrlRecord= await URLRecord.create({
        id:Date.now(),
        originURL,
        shortURL,
        URLCode:shortURL.split("/").at(-1)
     })
    return res.status(201).json({
        message:'URL record created successfully',
        data:createdUrlRecord
    })
 }