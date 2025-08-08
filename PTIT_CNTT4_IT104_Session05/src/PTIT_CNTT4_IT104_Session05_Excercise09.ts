class EncapsulationBook {
    private bookId: number;
    private bookTitle: string;
    private bookAuthor: string;
    private publishYear: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.bookId = id;
        this.bookTitle = title;
        this.bookAuthor = author;
        this.publishYear = year;
    }

    getId(): number {
        return this.bookId;
    }

    getTitle(): string {
        return this.bookTitle;
    }

    getAuthor(): string {
        return this.bookAuthor;
    }

    getYear(): number {
        return this.publishYear;
    }

    setTitle(newTitle: string): void {
        this.bookTitle = newTitle;
    }

    setAuthor(newAuthor: string): void {
        this.bookAuthor = newAuthor;
    }

    setYear(newYear: number): void {
        this.publishYear = newYear;
    }
}

class EncapsulationLibrary {
    private managedBooks: EncapsulationBook[] = [];

    addBook(book: EncapsulationBook): void {
        this.managedBooks.push(book);
    }

    viewBooks(): void {
        console.log("📚 Danh sách sách trong thư viện:");
        this.managedBooks.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} | Tên: ${book.getTitle()} | Tác giả: ${book.getAuthor()} | Năm: ${book.getYear()}`);
        });
    }

    deleteBookById(id: number): void {
        const initialLength = this.managedBooks.length;
        this.managedBooks = this.managedBooks.filter(book => book.getId() !== id);
        if (this.managedBooks.length < initialLength) {
            console.log(`Đã xóa sách có ID: ${id}`);
        } else {
            console.log(`Không tìm thấy sách có ID: ${id}`);
        }
    }

    updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        const bookToUpdate = this.managedBooks.find(book => book.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            bookToUpdate.setYear(newYear);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        } else {
            console.log(`Không tìm thấy sách có ID: ${id}`);
        }
    }
}
const bookA = new EncapsulationBook(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
const bookB = new EncapsulationBook(2, "Tuổi thơ dữ dội", "Phùng Quán", 1988);
const bookC = new EncapsulationBook(3, "Người lái đò sông Đà", "Nguyễn Tuân", 1960);

const encapsulationLibrary = new EncapsulationLibrary();
encapsulationLibrary.addBook(bookA);
encapsulationLibrary.addBook(bookB);
encapsulationLibrary.addBook(bookC);

encapsulationLibrary.viewBooks();

encapsulationLibrary.deleteBookById(2);
encapsulationLibrary.viewBooks();

encapsulationLibrary.updateBookById(3, "Người lái đò sông Đà (Sửa)", "Nguyễn Tuân", 1961);
encapsulationLibrary.viewBooks();
