export{};
class Book {
    private title:string;
    private author: string;

    constructor(title:string,author:string){
        this.title=title;
        this.author=author;
    }
    public getInfo():string{
        return `Title: ${this.title}, Author: ${ this.author}`
    }
}

class Library{
    private books: Book[]=[];

    public addBook(book: Book):void{
        this.books.push(book);
    }
    public getBook():void {
        console.log("Danh sach sach trong thu vien");
        this.books.forEach((book, index)=>{
            console.log(`${index+1}. ${book.getInfo()}`);
        });
    }
}

const book1=new Book("Nhap mon lap trinh voi Scratch","Nguyen Van A");
const book2=new Book("Lap trinh C co ban","Nguyen Van B");
const book3=new Book("Lap trinh Front-End co ban","Nguyen Van C");
const book4=new Book("Lap trinh voi Python","Nguyen Van D");
const book5=new Book("Lap trinh huong doi tuong","Nguyen Van E");

const library=new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

library.getBook();