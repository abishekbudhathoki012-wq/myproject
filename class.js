
const studentId = "001";
let studentName = "Anna";
let course = "Web Programming 2";
let isRegistered = true;

// 1. Display Variables
console.log(studentId);
console.log(studentName);
console.log(course);
console.log(isRegistered);

// 2. Our First Function
function showPortalMessage() {
    console.log("Student Portal ready.");
}

showPortalMessage();
showPortalMessage();

// 3. Function with One Parameter
function showStudent(name) {
    console.log("Student: " + name);
}

showStudent("Anna");
showStudent("Ken");

// 4. Function with Two Parameters
function showStudentCourse(name, course) {
    console.log(name + " " + course);
}

showStudentCourse("Anna", "Web Programming 2");
showStudentCourse("Web Programming 2", "Anna");

// 5. Return a Value
function getStudentLabel(name, course) {
    return name + " - " + course;
}

const label = getStudentLabel("Anna", "Web Programming 2");
console.log(label);

// 6. Student Portal: if
if (isRegistered === true) {
    console.log("Student is registered.");
}

// 7. Student Portal: if...else
if (isRegistered === true) {
    console.log("Student is registered.");
} else {
    console.log("Student is not registered.");
}

// 8. Student Score: if...else if...else
let studentScore = 75;

if (studentScore >= 80) {
    console.log("High score");
} else if (studentScore >= 60) {
    console.log("Pass");
} else {
    console.log("Needs improvement");
}

// 9. Student Score: High Score
let anotherScore = 85;

if (anotherScore >= 80) {
    console.log("High score");
} else if (anotherScore >= 60) {
    console.log("Pass");
}

// 10. Student Registration
if (isRegistered === true) {
    console.log("Registered");
}

// 11. Switch Statement
let courseName = "Web Programming 2";

switch (courseName) {
    case "Web Programming 1":
        console.log("Previous course");
        break;

    case "Web Programming 2":
        console.log("Current course");
        break;

    default:
        console.log("Other course");
}
for (let i = 1; i <= 3; i++) {
console.log("Loop:", i);
}
let count = 1;

while (count <= 3) {
console.log("Student number:", count);
    count++;
}



// 1. Creating an array
let studentNames1 = ["Anna", "Ken"];
console.log("1. Original Array:");
console.log(studentNames1);


// 2. Accessing array elements
let studentNames2 = ["Anna", "Ken", "Mika"];
console.log("2. Accessing Elements:");
console.log(studentNames2[0]);
console.log(studentNames2[1]);


// 3. Displaying all elements
const studentNames3 = ["Anna", "Ken", "Mika"];
console.log("3. Displaying All Elements:");
console.log(studentNames3[0]);
console.log(studentNames3[1]);
console.log(studentNames3[2]);


// 4. Checking undefined and array length
const studentNames4 = ["Anna", "Ken", "Mika"];
console.log("4. Undefined and Length:");
console.log(studentNames4[0]);
console.log(studentNames4[1]);
console.log(studentNames4[5]);
console.log("Length:", studentNames4.length);


// 5. Updating an array element
const studentNames5 = ["Anna", "Ken", "Mika"];
studentNames5[2] = "Mika Sato";
console.log("5. Updating Array:");
console.log(studentNames5);


// 6. Adding an element using push()
const studentNames6 = ["Anna", "Ken", "Mika"];
studentNames6[2] = "Mika Sato";
studentNames6.push("Ivan");
console.log("6. Push (Add at End):");
console.log(studentNames6);


// 7. Adding an element using unshift()
const studentNames7 = ["Anna", "Ken", "Mika"];
studentNames7[2] = "Mika Sato";
studentNames7.unshift("Ivan");
console.log("7. Unshift (Add at Beginning):");
console.log(studentNames7);


// 8. Removing an element using pop()
studentNames7.pop();
console.log("8. Pop (Remove from End):");
console.log(studentNames7);


// 9. Removing an element using shift()
studentNames7.shift();
console.log("9. Shift (Remove from Beginning):");
console.log(studentNames7);


// 10. Displaying array length
console.log("10. Total Students:");
console.log(studentNames7.length);
