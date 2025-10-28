import {Router} from 'express';
import { createPost, getPosts, postVote } from '../controllers/comments';
import msgLimiter from '../utils/limiter';

const router = Router();

router.post('/post',msgLimiter,createPost);
router.post('/get-posts',getPosts);
router.post('/post-vote',msgLimiter,postVote);

export default router;