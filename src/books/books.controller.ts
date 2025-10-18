import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
// import { AppService } from './app.service';
import { Book } from 'src/schemas/book.schema';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BookController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  createBook(@Body() createBookDto: CreateBookDto): Promise<Book> {
    return this.booksService.createBook(createBookDto);
  }

  @Get()
  findAll(): Promise<Book[]> {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Book> {
    return this.booksService.findOne(id);
  }

  @Put(':id')
  updateBook(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto): Promise<Book> {
    return this.booksService.updateBook(id, updateBookDto);
  }

  @Delete(':id')
  removeBook(@Param('id') id: string): Promise<{ message: string; }> {
    return this.booksService.removeBook(id);
  }
}
