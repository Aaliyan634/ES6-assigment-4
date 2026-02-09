// object banaya
const user = {
  name: "Aaliyan",
  sayName: function () {
    console.log("My name is:", this.name);
  }
};
//normal wala  method ko call keya
user.sayName();
//method ko variable main store karke call keya
const fn = user.sayName;
fn();
//broken context ko call se fix keya
fn.call(user);
