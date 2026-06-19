class Book {
    constructor(title,author,year)
    {
        this.title = title ;
        this.author = author ;
        this.year = year ;
        this.available = true ;
    }
}

class Lirary {
    constructor () 
    { this.books=[];}
    
    addBook(book) {this.books.push(book);
        console.log ( `"${book.title}" has been added to the library.`);
    }
    borrowBook(title) {
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
        if(!book) {
            console.log(`sorry "${title} is not in our library.`);
            return;
            }
        if(book.available){
            book.available = false;
            console.log(`success! you have borrowed "${book.title}" .`);
        }
        else{
            console.log(`sorry "${book.title}" is currenrtly checked out`);
        }
    }
    returnBook(title){
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
        if(book) {
            book.available = true;
            console.log(`thank you for returning "${book.title}"!`);
          }
        else {
            console,log("this book doesnt belong in our library!")
        }  
      }
    listAvailableBooks() {
        const availableBooks = this.books.filter(b => b.available);
        console.log("\n ---Available Books---");
        if(availableBooks.length === 0){
            console.log(`no available books at tghe moment`);
        }
        else{
            availableBooks.forEach(book => {console.log(`"${book.title}" by "${book.author}" in ("${book.year}")`)});
        }
        console.log("-------------\n");
    }
}    