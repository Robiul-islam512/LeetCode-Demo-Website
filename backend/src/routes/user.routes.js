import {Router} from 'express';
import { userRegister,userLogin } from '../controllers/user.controller.js';

import { upload } from '../middlewares/multer.middlewares.js';

const router = Router();

router.route('/register')
.post(
    upload.single("profileImg"),
    userRegister
);

router.route("/login").post(userLogin)

// router.route('/demo ').get(demoTest

export default router;
