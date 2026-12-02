import { DataTypes } from "sequelize";
import sequelize from "../utils/dbHelper.js";

//创建Url模型
const  URLRecord = sequelize.define(
  'URLRecord',
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.BIGINT,
      primaryKey:true,
    },
    originURL: {
      type: DataTypes.STRING,
      
    },
    shortURL: {
      type: DataTypes.STRING,
     
    },
    //识别码
    URLCode: {
      type: DataTypes.STRING,
      unique:true
     
    },
  },
  {
    // Other model options go here
    tableName:'url_record'
  },
);
export default URLRecord