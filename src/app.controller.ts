// import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
// import { AppService } from './app.service';
// import { BooksService } from './books/books.service';
// import { CreateBookDto } from './books/dto/create-book.dto';
// import { UpdateBookDto } from './books/dto/update-book.dto';

// @Controller()
// export class AppController {
//   constructor(private readonly booksService: BooksService) {}

//   @Post()
//   createBook(@Body() createBookDto: CreateBookDto): Promise<Book> {
//     return this.booksService.createBook(createBookDto);
//   }

//   @Get()
//   findAll(): Promise<Book[]> {
//     return this.booksService.findAll();
//   }

//   @Get(':id')
//   findOne

//   @Get()
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }
