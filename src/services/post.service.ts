import Post, { IPost } from '../models/post.model';

export const createPost = async (data: Partial<IPost>): Promise<IPost> => {
    return await Post.create(data);
};

export const getPosts = async (page: number = 1, limit: number = 10, sort: string = '-createdAt', filter: any = {}) => {
    const skip = (page - 1) * limit;
    const posts = await Post.find(filter)
        .populate('author', 'name email')
        .sort(sort)
        .skip(skip)
        .limit(limit);
    const total = await Post.countDocuments(filter);
    return {
        posts,
        pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        }
    };
};

export const getPostById = async (id: string): Promise<IPost | null> => {
    return await Post.findById(id).populate('author', 'name email');
};

export const updatePost = async (id: string, data: Partial<IPost>): Promise<IPost | null> => {
    return await Post.findByIdAndUpdate(id, data, { new: true });
};

export const deletePost = async (id: string): Promise<IPost | null> => {
    return await Post.findByIdAndDelete(id);
};
