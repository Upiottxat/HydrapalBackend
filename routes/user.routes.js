import express from 'express';
import { signIn ,signInWithGoogle,signUp} from '../controllers/user.controller.js';
const router = express.Router();

router.post("/signIn", (req, res) => {
    return signIn(req, res);
});
router.post("/signInWithGoogle", (req, res) => {
 return signInWithGoogle(req, res);
});
router.post("/signUp", (req, res) => {
 return signUp(req, res);
});
export default router;