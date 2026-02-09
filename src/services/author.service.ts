import Author, { IAuthor } from '../models/author.model';

export const createAuthor = async (data: Partial<IAuthor>): Promise<IAuthor> => {
    return await Author.create(data);
};

export const getAuthors = async (page: number = 1, limit: number = 10, sort: string = '-createdAt', filter: any = {}) => {
    const skip = (page - 1) * limit;
    const authors = await Author.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit);
    const total = await Author.countDocuments(filter);
    return {
        authors,
        pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        }
    };
};

export const getAuthorById = async (id: string): Promise<IAuthor | null> => {
    return await Author.findById(id);
};

export const updateAuthor = async (id: string, data: Partial<IAuthor>): Promise<IAuthor | null> => {
    return await Author.findByIdAndUpdate(id, data, { new: true });
};

export const deleteAuthor = async (id: string): Promise<IAuthor | null> => {
    return await Author.findByIdAndDelete(id);
};
