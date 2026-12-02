import cryptoRandomString from 'crypto-random-string'
import URLRecord from '../models/urlRecordModel.js'
import { NUMBER } from 'sequelize'
const PROJECT_URL=process.env.PROJECT_URL
const SHORT_URL_LENGTH=Number(process.env.SHORT_URL_LENGTH)
export const generateshortURL=async (customURLCode='')=>{
    //接收用户传递的识别码来生成一个短链接
    if(customURLCode){
   //如果用户输入了识别码,生成短链接
        return `${PROJECT_URL}/${customURLCode}`
    }

    //如果没有输入识别码
    let URLCode;
    while(true){ 
     URLCode=cryptoRandomString({
        length:SHORT_URL_LENGTH,
        type:'url-safe'
    })
    const urlRecord=await URLRecord.findOne({where:{URLCode}})
     //当在数据库中找不到urlRecord时,跳出循环
    if(!urlRecord){
        break;
    }
   }
   return `${PROJECT_URL}/${URLCode}`

}
