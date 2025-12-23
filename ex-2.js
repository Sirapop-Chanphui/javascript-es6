let studentProfile = {
  name: "John",
  age: 20,
  scores: {
    thai: 40,
  },
};

let studentScores = {
  math: 30,
  english: 70,
  tech: 100,
};

// Start coding here
const addProfileScore = (data, addData) => {
  data = { ...data };
  data.scores = { ...data.scores, ...addData };
  return data;
};
let newStudentProfile = addProfileScore(studentProfile, studentScores);
console.log(newStudentProfile);
console.log(studentProfile);
