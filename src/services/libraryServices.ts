import { APIRequestContext } from "@playwright/test";

export class LibraryService {

    constructor(private apiContext: APIRequestContext){
        this.apiContext = apiContext;
    }

    async addBook(payload:any){
        return this.apiContext.post('/Library/Addbook.php', {
            data:payload
        });
    }

    async getBookByAuthor(authorName:string) {
        return await this.apiContext.get(
            `/Library/GetBook.php?AuthorName=${authorName}`
        );
    }

    async getBookById(bookId:string) {
        return await this.apiContext.get(
            `/Library/GetBook.php?ID=${bookId}`
        );
    }

    async deleteBook(bookId: string) {
    return await this.apiContext.post('/Library/DeleteBook.php', {
      data: { ID: bookId },
    });
  }

}