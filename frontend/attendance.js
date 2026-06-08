let editingAttendanceId = null;

async function addAttendance() {

    const attendance = {

        studentName:
            document.getElementById("studentName").value,

        subject:
            document.getElementById("subject").value,

        date:
            document.getElementById("date").value,

        status:
            document.getElementById("status").value
    };

    if (editingAttendanceId !== null) {

        await fetch(
            `http://localhost:8081/attendance/${editingAttendanceId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(attendance)
            }
        );

        editingAttendanceId = null;

    } else {

        await fetch(
            "http://localhost:8081/attendance",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(attendance)
            }
        );
    }

    document.getElementById("studentName").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";

    loadAttendance();
}

async function loadAttendance() {

    const response =
        await fetch("http://localhost:8081/attendance");

    const attendance =
        await response.json();

    document.getElementById("attendanceCount").innerText =
        attendance.length;

    const attendanceList =
        document.getElementById("attendanceList");

    attendanceList.innerHTML = "";

    attendance.forEach(a => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${a.id}</td>
            <td>${a.studentName}</td>
            <td>${a.subject}</td>
            <td>${a.date}</td>
            <td>${a.status}</td>
            <td>

                <button class="btn btn-warning btn-sm"
                    onclick="editAttendance(
                    ${a.id},
                    '${a.studentName}',
                    '${a.subject}',
                    '${a.date}',
                    '${a.status}')">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteAttendance(${a.id})">
                    Delete
                </button>

            </td>
        `;

        attendanceList.appendChild(row);
    });
}

function editAttendance(
    id,
    studentName,
    subject,
    date,
    status
) {

    document.getElementById("studentName").value =
        studentName;

    document.getElementById("subject").value =
        subject;

    document.getElementById("date").value =
        date;

    document.getElementById("status").value =
        status;

    editingAttendanceId = id;
}

async function deleteAttendance(id) {

    await fetch(
        `http://localhost:8081/attendance/${id}`,
        {
            method: "DELETE"
        }
    );

    loadAttendance();
}

function searchAttendance() {

    const searchText =
        document.getElementById("search")
        .value.toLowerCase();

    const rows =
        document.querySelectorAll("#attendanceList tr");

    rows.forEach(row => {

        if (
            row.textContent
            .toLowerCase()
            .includes(searchText)
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";
        }
    });
}

loadAttendance();