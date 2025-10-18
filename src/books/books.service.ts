import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book, BookDocument } from '../schemas/book.schema';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
 
@Injectable()
export class BooksService {
    constructor(@InjectModel(Book.name) private bookModel: Model<BookDocument>) {}

    async createBook(createBookDto: CreateBookDto): Promise<Book> {
        const newBook = new this.bookModel(createBookDto);
        return newBook.save();
    }

    async findAll(): Promise<Book[]> {
        return this.bookModel.find();
    }

    // async findBookById(id: string): Promise<Book> {
    //     return this.bookModel.findById(id);
    // }

    async findOne(id: string): Promise<Book> {
        const book = await this.bookModel.findById(id);
        if (!book) {
            throw new NotFoundException('Book not found');
        }
        return book;
    }

    async updateBook(id: string, updateBookDto: UpdateBookDto): Promise<Book> {
        const updated = await this.bookModel.findByIdAndUpdate(id, updateBookDto, { new: true });
        if (!updated) {
            throw new NotFoundException('Book not found');
        }
        return updated;
    }

    async removeBook(id: string): Promise<{ message: string }> {
        const deleted = await this.bookModel.findByIdAndDelete(id);
        if (!deleted) {
            throw new NotFoundException('Book not found');
        }
        return { message: 'Book deleted successfully' }
    }
}
