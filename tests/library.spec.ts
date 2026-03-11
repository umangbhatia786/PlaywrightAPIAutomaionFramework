import { test, expect } from "@playwright/test";
import { createApiContext } from '../src/helpers/apiClient';
import { LibraryService } from '../src/services/libraryServices';
import { generateAddBookPayload } from '../src/utils/testData';


test.describe('Library API Automation Suite', ()=> {
    let libraryService: LibraryService;
    let bookId: string;
    let payload: any;

    test.beforeAll('Setting Up API Context and LibraySevice Object', async () => {
        const apiContext = await createApiContext();
        libraryService = new LibraryService(apiContext);
        payload = generateAddBookPayload();
    });

    test('Add Book API', async () => {

        const response = await libraryService.addBook(payload);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.Msg).toBe('successfully added');

        bookId = body.ID;
        expect(bookId).toBe(`${payload.isbn}${payload.aisle}`);
  });

    test('Get Book By Author', async () => {
        const response = await libraryService.getBookByAuthor(payload.author);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.length).toBeGreaterThan(0);
  });

  test('Get Book By ID', async () => {
        const response = await libraryService.getBookById(bookId);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body[0].isbn + body[0].aisle).toBe(bookId);
  });

  test('Delete Book API', async () => {
        const response = await libraryService.deleteBook(bookId);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.msg).toContain('successfully deleted');
  });

});