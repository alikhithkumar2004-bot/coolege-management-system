async function addMarks() {

    const marksData = {

        studentName:
            document.getElementById("studentName").value,

        subject:
            document.getElementById("subject").value,

        marks:
            document.getElementById("marks").value
    };

    await fetch(
        "http://localhost:8081/marks",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(marksData)
        }
    );

    document.getElementById("studentName").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("marks").value = "";

    loadMarks();
}

function calculateGrade(mark) {

    if (mark >= 90)
        return "A+";

    if (mark >= 80)
        return "A";

    if (mark >= 70)
        return "B";

    if (mark >= 60)
        return "C";

    return "Fail";
}

async function loadMarks() {

    const response =
        await fetch("http://localhost:8081/marks");

    const marks =
        await response.json();

    const marksList =
        document.getElementById("marksList");

    marksList.innerHTML = "";

    marks.forEach(m => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${m.id}</td>
            <td>${m.studentName}</td>
            <td>${m.subject}</td>
            <td>${m.marks}</td>
            <td>${calculateGrade(m.marks)}</td>
            <td>
                <button class="btn btn-danger btn-sm"
                    onclick="deleteMarks(${m.id})">
                    Delete
                </button>
            </td>
        `;

        marksList.appendChild(row);
    });
}

async function deleteMarks(id) {

    await fetch(
        `http://localhost:8081/marks/${id}`,
        {
            method: "DELETE"
        }
    );

    loadMarks();
}

function searchMarks() {

    const searchText =
        document.getElementById("search")
        .value.toLowerCase();

    const rows =
        document.querySelectorAll("#marksList tr");

    rows.forEach(row => {

        if (row.textContent.toLowerCase()
            .includes(searchText)) {

            row.style.display = "";

        } else {

            row.style.display = "none";
        }
    });
}
document.getElementById("marksCount").innerText =
    marks.length;

loadMarks();