const prompt = require("prompt-sync")();

const students = {
    student1: {
        rollNo: 101,
        name: "Rahul",
        marks: 85
    },
    student2: {
        rollNo: 102,
        name: "Aman",
        marks: 92
    },
    student3: {
        rollNo: 103,
        name: "Priya",
        marks: 45
    }
};

// Function to display all students
function displayStudents() {
    for (let key in students) {
        console.log("\n", key);

        for (let property in students[key]) {
            console.log(property, ":", students[key][property]);
        }
    }
}

// Function to add a student
function addStudent() {
    let roll = Number(prompt("Enter roll number: "));
    let name = prompt("Enter name: ");
    let marks = Number(prompt("Enter marks: "));

    let key = "student" + roll;

    if (students[key]) {
        console.log("Student already exists!");
        return;
    }

    students[key] = {
        rollNo: roll,
        name: name,
        marks: marks
    };

    console.log("Student added successfully!");
}

// Function to update marks
function updateMarks() {
    let roll = Number(prompt("Enter roll number: "));
    let found = false;

    for (let key in students) {
        if (students[key].rollNo === roll) {
            students[key].marks = Number(prompt("Enter new marks: "));
            found = true;
            console.log("Marks updated!");
            break;
        }
    }

    if (!found) {
        console.log("Student not found!");
    }
}

// Function to delete a student
function deleteStudent() {
    let roll = Number(prompt("Enter roll number: "));
    let found = false;

    for (let key in students) {
        if (students[key].rollNo === roll) {
            delete students[key];
            found = true;
            console.log("Student deleted!");
            break;
        }
    }

    if (!found) {
        console.log("Student not found!");
    }
}

// Function to find highest marks
function highestMarks() {
    let highest = -1;
    let topper = "";

    for (let key in students) {
        if (students[key].marks > highest) {
            highest = students[key].marks;
            topper = students[key].name;
        }
    }

    if (topper === "") {
        console.log("No students available.");
    } else {
        console.log("Topper:", topper);
        console.log("Highest Marks:", highest);
    }
}

// Function to calculate average
function averageMarks() {
    let total = 0;
    let count = 0;

    for (let key in students) {
        total += students[key].marks;
        count++;
    }

    if (count === 0) {
        console.log("No student records available.");
        return;
    }

    console.log("Average:", (total / count).toFixed(2));
}

// Function to display passed students
function passedStudents() {
    for (let key in students) {
        if (students[key].marks >= 50) {
            console.log(
                students[key].name,
                students[key].marks
            );
        }
    }
}

// Function to search student by roll number
function searchStudent() {
    let roll = Number(prompt("Enter roll number: "));
    let found = false;

    for (let key in students) {
        if (students[key].rollNo === roll) {
            console.log("Student Found!");
            console.log(students[key]);
            found = true;
            break;
        }
    }

    if (!found) {
        console.log("Student not found!");
    }
}

// Main menu
while (true) {
    console.log("\n===== STUDENT RECORD SYSTEM =====");
    console.log("1. Display all students");
    console.log("2. Add student");
    console.log("3. Update marks");
    console.log("4. Delete student");
    console.log("5. Find topper");
    console.log("6. Calculate average");
    console.log("7. Display passed students");
    console.log("8. Search student");
    console.log("9. Exit");

    let choice = Number(prompt("Enter your choice: "));

    switch (choice) {
        case 1:
            displayStudents();
            break;

        case 2:
            addStudent();
            break;

        case 3:
            updateMarks();
            break;

        case 4:
            deleteStudent();
            break;

        case 5:
            highestMarks();
            break;

        case 6:
            averageMarks();
            break;

        case 7:
            passedStudents();
            break;

        case 8:
            searchStudent();
            break;

        case 9:
            console.log("Exiting system...");
            process.exit();

        default:
            console.log("Invalid choice!");
    }
}
