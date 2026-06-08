alert("script.js loaded");

let editingId = null;
async function addStudent() {

    const student = {
        usn: document.getElementById("usn").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value
    };

    const url = editingId
        ? `http://localhost:8081/students/${editingId}`
        : "http://localhost:8081/students";

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    loadStudents();
}

async function loadStudents() {

    const response =
        await fetch("http://localhost:8081/students");

    const students =
        await response.json();

    if(document.getElementById("studentCount")) {
        document.getElementById("studentCount").innerText =
            students.length;
    }

    const departments = new Set();

    students.forEach(student => {
        departments.add(student.department);
    });

    if(document.getElementById("departmentCount")) {
        document.getElementById("departmentCount").innerText =
            departments.size;
    }

    const studentList =
        document.getElementById("studentList");

    if(!studentList) return;

    studentList.innerHTML = "";

    students.forEach(student => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
    <td>${student.id}</td>
    <td>${student.usn}</td>
    <td>${student.name}</td>
    <td>${student.email}</td>
    <td>${student.department}</td>
    <td>
        <button class="btn btn-warning btn-sm"
            onclick="editStudent(${student.id})">
            Edit
        </button>

        <button class="btn btn-danger btn-sm"
            onclick="deleteStudent(${student.id})">
            Delete
        </button>
    </td>
`;

        studentList.appendChild(row);
    });
}




function editStudent(id, name, email, department) {
    document.getElementById("usn").value = usn;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("department").value = department;

    editingId = id;
}

async function deleteStudent(id) {

    await fetch(
        `http://localhost:8081/students/${id}`,
        {
            method: "DELETE"
        }
    );

    loadStudents();
}

function searchStudents() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const rows =
        document.querySelectorAll("#studentList tr");

    console.log("Rows found:", rows.length);
    console.log("Search:", searchText);

    rows.forEach(row => {

        if (row.textContent.toLowerCase().includes(searchText)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}
loadStudents();