//连接数据库
import { Sequelize } from "sequelize";

//新建数据库连接配置对象
const dbConfig={
    port:process.env.DB_PORT,
    username:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE,
    host:process.env.DB_HOST
}


//新建sequelize数据库连接对象
const sequelize=new Sequelize(dbConfig.database,dbConfig.username,dbConfig.password,{
    host:dbConfig.localhost,
    dialect: 'postgres',
    logging:false  //关闭控制台日志
}) 
try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }


  export default sequelize