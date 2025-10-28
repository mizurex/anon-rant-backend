import {Router} from 'express';
import { createPost, getPosts, postVote } from '../controllers/comments';


const router = Router();

router.post('/post',createPost);
router.post('/get-posts',getPosts);
router.post('/post-vote',postVote);

export default router;