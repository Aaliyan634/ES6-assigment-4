function introduce(city, country) {
  console.log(
    "Name", this.name,
    "| city", city,"| country", country
  )
}
const person1 = {
  name: "Aaliyan"
};
const person2 = {
  name: "Farhan"
};
// using call
introduce.call(person1, "lahore","pakistan")
// using apply
introduce.apply(person2, ["karachi", "pakistan"]);
// argument count change
introduce.call(person1, "Islamabad");
