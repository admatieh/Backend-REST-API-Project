import mongoose, { Document, Schema } from 'mongoose';

export interface IAuthor extends Document {
    name: string;
    email: string;
    bio?: string;
    createdAt: Date;
    updatedAt: Date;
}

const AuthorSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    bio: { type: String },
}, { timestamps: true });

export default mongoose.model<IAuthor>('Author', AuthorSchema);
