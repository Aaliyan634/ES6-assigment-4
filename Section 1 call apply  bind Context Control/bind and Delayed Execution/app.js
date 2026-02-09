const student = {
  name: "aaliyan",
  showName: function () {
    console.log("student name is", this.name);
  }};
// direct delayed call context lost ho gaya hay
setTimeout(student.showName, 1000)
// bind se context fix keya 
const boundFunction = student.showName.bind(student);
// delay execution bind kay sath
setTimeout(boundFunction, 2000)
