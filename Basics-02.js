// Q1. Student Result Management System
// 10 marks
// You are given the following object:
const student = {
    name: "Rahul",
    age: 20,
    subjects: ["Maths", "Science", "English", "Computer"],
    marks: [85, 42, 91, 67]
};


// Perform the following tasks:
// 1. Use for...in to print all the keys and their corresponding values in the student object.
// 2. Use for...of to print all the subjects.
// 3. Use forEach() to print each subject along with its corresponding marks.
// 4. Use filter() to create a new array containing marks greater than or equal to 50.
// 5. Use map() to create a new array where 5 bonus marks are added to every subject's marks.
// 6. Use reduce() to calculate the total marks obtained.

for(let i in student){
    console.log(i, student[i])
}

for(let i of student[subjects]){
    console.log(i);
}

student[subjects].forEach(sub, index => {
    console.log(sub,marks[index])
});

const newarr1 = student[marks].filter(mark >= mark>=50)

const newarr2= student[marks].map(mark >= mark+5)

const sum= student.reduce((total, mark)>= total+mark, 0)