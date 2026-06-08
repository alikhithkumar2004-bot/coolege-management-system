alert("result.js loaded");

async function addResult() {

    const averageMarks =
        parseFloat(document.getElementById("averageMarks").value);

    let grade = "";
    let resultStatus = "";

    if (averageMarks >= 90) {
        grade = "A+";
        resultStatus = "Pass";
    } else if (averageMarks >= 80) {
        grade = "A";
        resultStatus = "Pass";
    } else if (averageMarks >= 70) {
        grade = "B";
        resultStatus = "Pass";
    } else if (averageMarks >= 60) {
        grade = "C";
        resultStatus = "Pass";
    } else {
        grade = "Fail";
        resultStatus = "Fail";
    }

    const result = {
        studentName: document.getElementById("studentName").value,
        averageMarks: averageMarks,
        grade: grade,
        result: resultStatus
    };

    await fetch("http://localhost:8081/results", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(result)
    });

    document.getElementById("studentName").value = "";
    document.getElementById("averageMarks").value = "";

    loadResults();
}

async function loadResults() {

    const response =
        await fetch("http://localhost:8081/results");

    const results =
        await response.json();

    document.getElementById("resultCount").innerText =
        results.length;

    const resultList =
        document.getElementById("resultList");

    resultList.innerHTML = "";

    results.forEach(r => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${r.id}</td>
            <td>${r.studentName}</td>
            <td>${r.averageMarks}</td>
            <td>${r.grade}</td>
            <td>${r.result}</td>
            <td>
                <button class="btn btn-danger btn-sm"
                    onclick="deleteResult(${r.id})">
                    Delete
                </button>
            </td>
        `;

        resultList.appendChild(row);
    });
}

async function deleteResult(id) {

    await fetch(
        `http://localhost:8081/results/${id}`,
        {
            method: "DELETE"
        }
    );

    loadResults();
}

function searchResults() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const rows =
        document.querySelectorAll("#resultList tr");

    rows.forEach(row => {

        if (row.textContent.toLowerCase().includes(searchText)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

loadResults();