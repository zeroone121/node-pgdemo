import { Router } from "express";
import { createUrlRecord } from "../controllers/createUrl.js";

const urlRecordRouter=new Router()

urlRecordRouter.route("/urlRecord").post(createUrlRecord)

//导出路由
export default urlRecordRouter