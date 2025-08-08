// Tính kế thừa
// 1 CLASS khi kế thừa CLASS cha thì sẽ có các thuộc tính và phương thức của class cha
class Animal {
    constructor(name) {
        this.name = name;
    }
    sound() {
        return `Tiếng kêu của: ${this.name}`;
    }
}
class Dog extends Animal {
}
const dog1 = new Dog("chó");
console.log(dog1.sound());
