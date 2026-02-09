class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age
  }
  introduce() {
    console.log("name", this.name, "| age:", this.age);
  }
}
const student1 = new Student("Huzaifa", 20);
const student2 = new Student("Shahzaib", 22);
student1.introduce();
student2.introduce();
