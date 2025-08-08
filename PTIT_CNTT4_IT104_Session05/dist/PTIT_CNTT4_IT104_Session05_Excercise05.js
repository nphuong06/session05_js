class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        if (width > 0) {
            this.width = width;
        }
        else {
            console.log("Chiều rộng phải lớn hơn 0.");
        }
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        if (height > 0) {
            this.height = height;
        }
        else {
            console.log("Chiều dài phải lớn hơn 0.");
        }
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
const myRectangle = new Rectangle(5, 10);
console.log("Chiều rộng:", myRectangle.getWidth());
console.log("Chiều dài:", myRectangle.getHeight());
console.log("Chu vi:", myRectangle.getPerimeter());
console.log("Diện tích:", myRectangle.getArea());
myRectangle.setWidth(8);
myRectangle.setHeight(12);
console.log("\n===Sau khi cập nhật===");
console.log("Chiều rộng:", myRectangle.getWidth());
console.log("Chiều dài:", myRectangle.getHeight());
console.log("Chu vi:", myRectangle.getPerimeter());
console.log("Diện tích:", myRectangle.getArea());
