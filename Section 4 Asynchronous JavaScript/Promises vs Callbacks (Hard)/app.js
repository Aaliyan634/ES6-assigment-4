function stepOne() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("step 1 completed at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  });
}
function stepTwo() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("step 2 completed at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  });
}
function stepThree() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("Step 3 complet at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  })
}
// promise chain
stepOne()
  .then(function () {
    return stepTwo();
  })
  .then(function () {
    return stepThree();
  })
  .then(function () {
    console.log("All steps completed");
  });
