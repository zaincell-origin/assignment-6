let students = [];
let editIndex = -1;

let form = document.getElementById("studentForm");
let table = document.getElementById("studentTable");
let message = document.getElementById("message");
let count = document.getElementById("count");
let empty = document.getElementById("empty");
let addBtn = document.getElementById("addBtn");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let age = document.getElementById("age").value.trim();
    let course = document.getElementById("course").value.trim();
    let email = document.getElementById("email").value.trim();

    message.textContent = "";

    if (name == "" || roll == "" || age == "" || course == "" || email == "") {
        message.textContent = "Please fill all fields.";
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Enter a valid email.";
        return;
    }

    if (age <= 15) {
        message.textContent = "Age must be greater than 15.";
        return;
    }

    let duplicate = students.findIndex(function (student, index) {
        return student.roll == roll && index != editIndex;
    });

    if (duplicate != -1) {
        message.textContent = "Roll Number already exists.";
        return;
    }

    let student = {
        name: name,
        roll: roll,
        age: age,
        course: course,
        email: email
    };

    if (editIndex == -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
        addBtn.textContent = "Add Student";
    }

    form.reset();
    showStudents();

});

function showStudents(list = students) {

    table.innerHTML = "";

    if (list.length == 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }

    for (let i = 0; i < list.length; i++) {

        table.innerHTML += `
        <tr>

            <td>${list[i].name}</td>

            <td>${list[i].roll}</td>

            <td>${list[i].age}</td>

            <td>${list[i].course}</td>

            <td>${list[i].email}</td>

            <td>

                <button onclick="editStudent(${students.indexOf(list[i])})">
                    Edit
                </button>

                <button onclick="deleteStudent(${students.indexOf(list[i])})">
                    Delete
                </button>

            </td>

        </tr>
        `;
    }

    count.textContent = students.length;

}

function deleteStudent(index) {

    let check = confirm("Are you sure?");

    if (check) {

        students.splice(index, 1);

        showStudents();

    }

}

function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("age").value = student.age;
    document.getElementById("course").value = student.course;
    document.getElementById("email").value = student.email;

    editIndex = index;

    addBtn.textContent = "Update Student";

}

document.getElementById("search").addEventListener("input", function () {

    let value = this.value.toLowerCase();

    let result = students.filter(function (student) {

        return student.name.toLowerCase().includes(value) ||
               student.roll.toLowerCase().includes(value) ||
               student.course.toLowerCase().includes(value);

    });

    showStudents(result);

});

document.getElementById("sortAZ").addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.name.localeCompare(b.name);

    });

    showStudents();

});

document.getElementById("sortZA").addEventListener("click", function () {

    students.sort(function (a, b) {

        return b.name.localeCompare(a.name);

    });

    showStudents();

});

document.getElementById("darkBtn").addEventListener("click", function () {

    document.body.classList.toggle("dark");

});

showStudents();