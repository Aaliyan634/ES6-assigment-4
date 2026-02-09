class Person {
  constructor(name) {
    this.name = name}
introduce() {
    console.log("Hi, I am", this.name);
  }
}
class Student extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }
introduce() {
    super.introduce();
    console.log("my grade is", this.grade);
  }
}

const person1 = new Person("Ahmed");
const student1 = new Student("Aaliyan", "A")
person1.introduce();
student1.introduce();
