import { Router } from "express";
import { getOriginURL } from "../controllers/urlRedirectController.js";

const urlRedirectRouter=new Router()

urlRedirectRouter.route("/:URLCode").get(getOriginURL)

export default urlRedirectRouter