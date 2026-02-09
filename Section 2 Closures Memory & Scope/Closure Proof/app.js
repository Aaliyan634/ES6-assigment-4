function counter() {
  let count = 0; // private variable
return function () {
    count++;
    console.log("count value", count);
  };
}
const myCounter = counter();
myCounter();
myCounter();
myCounter();
