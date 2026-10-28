import { Router } from "express";
import { loginUser, registeruser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { refershAcccessToken } from "../controllers/user.controller.js";
import { logoutUser } from "../controllers/user.controller.js";
const router = Router();



router.route("/register").post(
    upload.fields([

    
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    registeruser)

router.route("/login").post(loginUser)
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/refresh-token").post(refershAcccessToken)





export default router;