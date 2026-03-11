
export function generateAddBookPayload() {
    const random = Math.floor(Math.random() * 1000);

    return {
        name: 'Learn Playwright API Automation',
        isbn: `isbn${random}`,
        aisle: `${random}`,
        author: 'Umang',
    };

};