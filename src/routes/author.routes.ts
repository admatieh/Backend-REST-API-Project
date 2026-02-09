import { Router } from 'express';
import * as authorController from '../controllers/author.controller';
import { validate, authorSchema, updateAuthorSchema } from '../middlewares/validate.middleware';

const router = Router();

router.post('/', validate(authorSchema), authorController.create);
router.get('/', authorController.getAll);
router.get('/:id', authorController.getOne);
router.put('/:id', validate(updateAuthorSchema), authorController.update);
router.delete('/:id', authorController.remove);

export default router;
