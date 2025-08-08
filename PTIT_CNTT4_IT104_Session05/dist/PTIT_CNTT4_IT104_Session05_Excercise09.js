class EncapsulationBook {
    constructor(id, title, author, year) {
        this.bookId = id;
        this.bookTitle = title;
        this.bookAuthor = author;
        this.publishYear = year;
    }
    getId() {
        return this.bookId;
    }
    getTitle() {
        return this.bookTitle;
    }
    getAuthor() {
        return this.bookAuthor;
    }
    getYear() {
        return this.publishYear;
    }
    setTitle(newTitle) {
        this.bookTitle = newTitle;
    }
    setAuthor(newAuthor) {
        this.bookAuthor = newAuthor;
    }
    setYear(newYear) {
        this.publishYear = newYear;
    }
}
class EncapsulationLibrary {
    constructor() {
        this.managedBooks = [];
    }
    addBook(book) {
        this.managedBooks.push(book);
    }
    viewBooks() {
        console.log("📚 Danh sách sách trong thư viện:");
        this.managedBooks.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} | Tên: ${book.getTitle()} | Tác giả: ${book.getAuthor()} | Năm: ${book.getYear()}`);
        });
    }
    deleteBookById(id) {
        const initialLength = this.managedBooks.length;
        this.managedBooks = this.managedBooks.filter(book => book.getId() !== id);
        if (this.managedBooks.length < initialLength) {
            console.log(`Đã xóa sách có ID: ${id}`);
        }
        else {
            console.log(`Không tìm thấy sách có ID: ${id}`);
        }
    }
    updateBookById(id, newTitle, newAuthor, newYear) {
        const bookToUpdate = this.managedBooks.find(book => book.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            bookToUpdate.setYear(newYear);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        }
        else {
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
