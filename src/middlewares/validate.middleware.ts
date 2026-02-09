import { Request, Response, NextFunction } from 'express';
import Joi, { Schema } from 'joi';

export const validate = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const errorMessage = error.details.map((detail) => detail.message).join(', ');
            return res.status(400).json({ error: errorMessage });
        }
        next();
    };
};

export const authorSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    bio: Joi.string().allow('').optional(),
});

export const updateAuthorSchema = Joi.object({
    name: Joi.string().optional(),
    email: Joi.string().email().optional(),
    bio: Joi.string().allow('').optional(),
});

export const postSchema = Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
    author: Joi.string().required(), // Should be ObjectId string
    status: Joi.string().valid('draft', 'published').default('draft'),
    tags: Joi.array().items(Joi.string()).optional(),
});

export const updatePostSchema = Joi.object({
    title: Joi.string().optional(),
    content: Joi.string().optional(),
    author: Joi.string().optional(),
    status: Joi.string().valid('draft', 'published').optional(),
    tags: Joi.array().items(Joi.string()).optional(),
});
