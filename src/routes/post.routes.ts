import { Router } from 'express';
import * as postController from '../controllers/post.controller';
import { validate, postSchema, updatePostSchema } from '../middlewares/validate.middleware';

const router = Router();

router.post('/', validate(postSchema), postController.create);
router.get('/', postController.getAll);
router.get('/:id', postController.getOne);
router.put('/:id', validate(updatePostSchema), postController.update);
router.delete('/:id', postController.remove);

export default router;
