class EncapBook {
    private bookId: number;
    private bookTitle: string;
    private bookAuthor: string;

    constructor(bookId: number, bookTitle: string, bookAuthor: string) {
        this.bookId = bookId;
        this.bookTitle = bookTitle;
        this.bookAuthor = bookAuthor;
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

    setTitle(newTitle: string): void {
        this.bookTitle = newTitle;
    }

    setAuthor(newAuthor: string): void {
        this.bookAuthor = newAuthor;
    }
}

class EncapLibrary {
    private bookList: EncapBook[] = [];

    addBookToLibrary(book: EncapBook): void {
        this.bookList.push(book);
    }

    viewBookList(): void {
        console.log("📘 Danh sách sách trong EncapLibrary:");
        this.bookList.forEach((bk, index) => {
            console.log(`${index + 1}. ${bk.getTitle()} - Tác giả: ${bk.getAuthor()}`);
        });
    }

    updateBookById(bookId: number, newTitle: string, newAuthor: string): void {
        const target = this.bookList.find(bk => bk.getId() === bookId);
        if (target) {
            target.setTitle(newTitle);
            target.setAuthor(newAuthor);
            console.log(`Đã cập nhật sách có ID ${bookId}`);
        } else {
            console.log(`Không tìm thấy sách có ID ${bookId}`);
        }
    }

    searchBookByTitle(keyword: string): void {
        const results = this.bookList.filter(bk =>
            bk.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );

        if (results.length > 0) {
            console.log(`🔍 Tìm thấy ${results.length} kết quả cho "${keyword}":`);
            results.forEach((bk, idx) => {
                console.log(`${idx + 1}. ${bk.getTitle()} - Tác giả: ${bk.getAuthor()}`);
            });
        } else {
            console.log(`Không tìm thấy sách với từ khóa "${keyword}".`);
        }
    }
}

const encapBook1 = new EncapBook(101, "Cây tre trăm đốt", "Tác giả A");
const encapBook2 = new EncapBook(102, "Ăn khế trả vàng", "Tác giả B");
const encapBook3 = new EncapBook(103, "Tấm Cám", "Tác giả C");
const encapBook4 = new EncapBook(104, "Sọ Dừa", "Tác giả D");
const encapBook5 = new EncapBook(105, "Thánh Gióng", "Tác giả E");

const encapLibrary = new EncapLibrary();

encapLibrary.addBookToLibrary(encapBook1);
encapLibrary.addBookToLibrary(encapBook2);
encapLibrary.addBookToLibrary(encapBook3);
encapLibrary.addBookToLibrary(encapBook4);
encapLibrary.addBookToLibrary(encapBook5);

encapLibrary.viewBookList();

encapLibrary.searchBookByTitle("cám");

encapLibrary.updateBookById(103, "Tấm Cám (Bản cập nhật)", "Tác giả C+");
encapLibrary.viewBookList();
