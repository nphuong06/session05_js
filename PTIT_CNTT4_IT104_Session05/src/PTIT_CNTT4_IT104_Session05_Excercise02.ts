class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    printInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Tuổi: ${this.age}`);
        console.log(`Email: ${this.email}`);
        console.log('-------------------');
    }
}
const students: Student[] = [];
students.push(new Student(1, 20, "student1@example.com"));
students.push(new Student(2, 21, "student2@example.com"));
students.push(new Student(3, 22, "student3@example.com"));
for (const student of students) {
    student.printInfo();
}
  