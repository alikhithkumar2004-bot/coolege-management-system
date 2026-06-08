alert("department.js loaded");
let editingDepartmentId = null;

async function addDepartment() {

    const department = {

        departmentName:
            document.getElementById("departmentName").value,

        hodName:
            document.getElementById("hod").value,

         departmentEmail:
            document.getElementById("departmentEmail").value,
    };
 
    console.log(department);
    await fetch(
        "http://localhost:8081/departments",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(department)
        }
    );

    loadDepartments();
}

async function loadDepartments() {

    const response =
        await fetch("http://localhost:8081/departments");

    const departments =
        await response.json();

        console.log(departments);
    document.getElementById("departmentCount").innerText =
        departments.length;

    const departmentList =
        document.getElementById("departmentList");

    departmentList.innerHTML = "";

    departments.forEach(d => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${d.id}</td>
            <td>${d.departmentName}</td>
            <td>${d.hodName}</td>
             <td>${d.departmentEmail}</td>
            <td>

                <button class="btn btn-warning btn-sm"
                    onclick="editDepartment(${d.id},
                    '${d.departmentName}',
                    '${d.hodName}',
                     '${d.departmentEmail}')">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteDepartment(${d.id})">
                    Delete
                </button>

            </td>
        `;

        departmentList.appendChild(row);
    });
}

async function deleteDepartment(id) {

    await fetch(`http://localhost:8081/departments/${id}`, {
        method: "DELETE"
    });

    loadDepartments();
}

function searchDepartments() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const rows =
        document.querySelectorAll("#departmentList tr");

    rows.forEach(row => {

        if (row.textContent.toLowerCase().includes(searchText)) {

            row.style.display = "";

        } else {

            row.style.display = "none";
        }
    });
}

loadDepartments();