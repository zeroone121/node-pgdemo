import express from 'express'
import urlRecordRouter from './routes/urlRecordRoute.js'
import cors from  'cors'
import urlRedirectRouter from './routes/urlRedirceRoute.js'
import swaggerUi from 'swagger-ui-express'
//导入json格式的api文档
import swaggerDocument from './swagger.json' with {type:'json'}
const app=express()

//鉴权中间件

//格式处理中间件
app.use(express.json()) //处理json格式的数据
//跨域中间件
app.use(cors())//处理跨域问题

//加载api文档中间件
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(swaggerDocument))

//限流中间件 rateLimiter

//logging中间件

app.use('/v1',urlRecordRouter)//路由
app.use('/v1',urlRedirectRouter)

//全局错误中间件

//导出app
export default app