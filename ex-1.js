let studentProfile = {
  name: "John",
  age: 20,
  scores: {
    thai: 40,
  },
};

let additionalProperties = {
  photo: "https://placedog.net/500",
  hobbies: ["Football", "Coding"],
};

// Start coding here
const addProfile = (data, addData) => {
  data = { ...data, ...addData };
  return data;
};

let newStudentProfile = addProfile(studentProfile, additionalProperties);
console.log(newStudentProfile);
console.log(studentProfile);
