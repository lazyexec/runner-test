console.log("Testing Runner Started");
console.log("----------------------");
import dummyUsers from "./dummy/dummy-users";

const users = dummyUsers.multiple;
for (const user of users) {
  console.log(`User: ${user.name}, Email: ${user.email}`);
}

console.log("----------------------");
console.log("Testing Runner Ended");
