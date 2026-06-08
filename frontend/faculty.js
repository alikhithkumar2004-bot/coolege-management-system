let editingFacultyId = null;

async function addFaculty() {

    const faculty = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value
       
    };

    if (editingFacultyId !== null) {

        await fetch(`http://localhost:8081/faculty/${editingFacultyId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(faculty)
        });

        editingFacultyId = null;

    } else {

        await fetch("http://localhost:8081/faculty", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(faculty)
        });
    }

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("designation").value= "";
    loadFaculty();
}

async function loadFaculty() {

    const response = await fetch("http://localhost:8081/faculty");

    const faculty = await response.json();

    const facultyList = document.getElementById("facultyList");

    facultyList.innerHTML = "";

    faculty.forEach(f => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${f.id}</td>
            <td>${f.name}</td>
            <td>${f.email}</td>
            <td>${f.department}</td>
            <td>${f.designation}</td>
            
                <button class="btn btn-warning btn-sm"
                    onclick="editFaculty(${f.id}, '${f.name}', '${f.email}', '${f.department}', '${f.designation}')">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteFaculty(${f.id})">
                    Delete
                </button>
            </td>
        `;

        facultyList.appendChild(row);
    });
}

function editFaculty(id, name, email, department,designation) {

    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("department").value = department;
     document.getElementById("designation").value = designation;
    editingFacultyId = id;
}

async function deleteFaculty(id) {

    await fetch(`http://localhost:8081/faculty/${id}`, {
        method: "DELETE"
    });

    loadFaculty();
}

function searchFaculty() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const rows =
        document.querySelectorAll("#facultyList tr");

    rows.forEach(row => {

        if (row.textContent.toLowerCase().includes(searchText)) {

            row.style.display = "";

        } else {

            row.style.display = "none";
        }
    });
}

loadFaculty();