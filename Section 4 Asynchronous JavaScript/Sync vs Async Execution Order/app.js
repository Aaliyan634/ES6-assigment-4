console.log("start");
function normalFunction() {
  console.log("inside normal function");
}
normalFunction()
setTimeout(function () {
  console.log("inside setTimeout")
}, 0);

console.log("end");
