import { Request, Response } from 'express';
import * as postService from '../services/post.service';

export const create = async (req: Request, res: Response) => {
    try {
        const post = await postService.createPost(req.body);
        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
};

export const getAll = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const sort = (req.query.sort as string) || '-createdAt';

        const filter: any = {};
        if (req.query.status) filter.status = (req.query.status as string);
        if (req.query.author) filter.author = (req.query.author as string);
        if (req.query.tag) filter.tags = (req.query.tag as string);

        const result = await postService.getPosts(page, limit, sort, filter);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const getOne = async (req: Request, res: Response) => {
    try {
        const post = await postService.getPostById(req.params.id as string);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const update = async (req: Request, res: Response) => {
    try {
        const post = await postService.updatePost(req.params.id as string, req.body);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.status(200).json(post);
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
};

export const remove = async (req: Request, res: Response) => {
    try {
        const post = await postService.deletePost(req.params.id as string);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        res.status(200).json({ message: 'Post deleted' });
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};
