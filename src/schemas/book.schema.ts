import { Collection } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

// export const BookSchema = new Schema

export type BookDocument = Book & Document;

@Schema({
    collection:'books',
    timestamps: true,
})

export class Book{
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    author: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    publishedYear: number;

    @Prop({ required: true })
    price: number;

    @Prop({ required: true })
    genre: string;

    @Prop({ required: true })
    imgUrl: string;
}

export const BookSchema = SchemaFactory.createForClass(Book);