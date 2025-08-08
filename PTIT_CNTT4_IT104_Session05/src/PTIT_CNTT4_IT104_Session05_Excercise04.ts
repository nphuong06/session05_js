class Car {
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: number;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    public printInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Tên xe: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng sản xuất: ${this.company}`);
    }
}
const hondaCar = new Car(202, "Honda Civic", 2022, "Honda");
hondaCar.printInfo();
console.log("\n--- Kiểm tra truy cập ---");
console.log("Name (public):", hondaCar.name);
// console.log("Year (protected):", hondaCar.year);   //  Lỗi – không truy cập được từ ngoài lớp
// console.log("Company (private):", hondaCar.company); // Lỗi – không truy cập được từ ngoài lớp
// hondaCar.id = 999; // Lỗi – không thể gán lại giá trị cho readonly
