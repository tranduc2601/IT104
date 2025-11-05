"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `Title: ${this.title}, Author: ${this.author}`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBook() {
        console.log("Danh sach sach trong thu vien");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
}
const book1 = new Book("Nhap mon lap trinh voi Scratch", "Nguyen Van A");
const book2 = new Book("Lap trinh C co ban", "Nguyen Van B");
const book3 = new Book("Lap trinh Front-End co ban", "Nguyen Van C");
const book4 = new Book("Lap trinh voi Python", "Nguyen Van D");
const book5 = new Book("Lap trinh huong doi tuong", "Nguyen Van E");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.getBook();
//# sourceMappingURL=index.js.map