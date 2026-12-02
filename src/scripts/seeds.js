import URLRecord from "../models/urlRecordModel.js";
import sequelize from "../utils/dbHelper.js";

//同步模型到数据库中
await URLRecord.sync({force:true})

//同步模型后应该关闭与数据库的连接
await sequelize.close()