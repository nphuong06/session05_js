class BookDocument {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    getInfo(): string {
        return `"${this.title}" - ${this.author}`;
    }

    getId(): number {
        return this.id;
    }

    updateInfo(newTitle: string, newAuthor: string): void {
        this.title = newTitle;
        this.author = newAuthor;
    }
}

class BookStore {
    private items: BookDocument[] = [];

    addItem(item: BookDocument): void {
        this.items.push(item);
    }

    viewItems(): void {
        this.items.forEach((item, index) => {
            console.log(`${index + 1}. ${item.getInfo()}`);
        });
    }

    updateItemById(id: number, newTitle: string, newAuthor: string): void {
        const item = this.items.find((i) => i.getId() === id);
        if (item) {
            item.updateInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật tài liệu có ID: ${id}`);
        } else {
            console.log(`Không tìm thấy tài liệu với ID: ${id}`);
        }
    }
}

const doc1 = new BookDocument(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const doc2 = new BookDocument(2, "Lão Hạc", "Nam Cao");
const doc3 = new BookDocument(3, "Tắt Đèn", "Ngô Tất Tố");
const doc4 = new BookDocument(4, "Tuổi Thơ Dữ Dội", "Phùng Quán");
const doc5 = new BookDocument(5, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu");

const myBookStore = new BookStore();
myBookStore.addItem(doc1);
myBookStore.addItem(doc2);
myBookStore.addItem(doc3);
myBookStore.addItem(doc4);
myBookStore.addItem(doc5);

myBookStore.viewItems();
myBookStore.updateItemById(3, "Tắt Đèn (Sửa đổi)", "Ngô Tất Tố");
myBookStore.viewItems();
  