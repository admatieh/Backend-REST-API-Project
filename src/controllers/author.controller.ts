import { Request, Response } from 'express';
import * as authorService from '../services/author.service';

export const create = async (req: Request, res: Response) => {
    try {
        const author = await authorService.createAuthor(req.body);
        res.status(201).json(author);
    } catch (error) {
        // Basic error handling for duplicates/validation, will be improved with centralized handler
        res.status(400).json({ error: (error as Error).message });
    }
};

export const getAll = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const sort = (req.query.sort as string) || '-createdAt';

        // Filter extraction
        const filter: any = {};
        if (req.query.name) filter.name = { $regex: (req.query.name as string), $options: 'i' };
        if (req.query.email) filter.email = (req.query.email as string);

        const result = await authorService.getAuthors(page, limit, sort, filter);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const getOne = async (req: Request, res: Response) => {
    try {
        const author = await authorService.getAuthorById(req.params.id as string);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        res.status(200).json(author);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const update = async (req: Request, res: Response) => {
    try {
        const author = await authorService.updateAuthor(req.params.id as string, req.body);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        res.status(200).json(author);
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
};

export const remove = async (req: Request, res: Response) => {
    try {
        const author = await authorService.deleteAuthor(req.params.id as string);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        res.status(200).json({ message: 'Author deleted' });
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};
