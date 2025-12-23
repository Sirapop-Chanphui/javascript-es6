let studentProfile = {
  name: "John",
  age: 20,
  scores: {
    thai: 40,
  },
  hobbies: ["Football", "Coding"],
};

let additionalHobbies = ["Painting", "Yoga"];

// Start coding here
const addStudentHobbies = (data, addData) => {
  data = { ...data };
  data.hobbies = [...data.hobbies, ...addData];
  return data;
};

let newStudentProfile = addStudentHobbies(studentProfile, additionalHobbies);

console.log(newStudentProfile);
console.log(studentProfile);
