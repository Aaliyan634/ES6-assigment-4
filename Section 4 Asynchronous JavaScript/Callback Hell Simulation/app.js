function stepOne(callback) {
  setTimeout(function () {
    console.log("step 1 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
function stepTwo(callback) {
  setTimeout(function () {
    console.log("step 2 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
function stepThree(callback) {
  setTimeout(function () {
    console.log("step 3 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
// callback hell start
stepOne(function () {
  stepTwo(function () {
    stepThree(function () {
      console.log("sll steps complete")
    });
  });
})
