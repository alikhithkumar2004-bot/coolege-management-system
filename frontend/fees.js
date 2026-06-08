alert("fees.js loaded");

let editingFeesId = null;

async function addFees() {

    const totalFee =
        parseFloat(
            document.getElementById("totalFee").value
        );

    const feePaid =
        parseFloat(
            document.getElementById("feePaid").value
        );

    const balanceFee =
        totalFee - feePaid;

    const fees = {

        studentUsn:
            document.getElementById("studentUsn").value,

        studentName:
            document.getElementById("studentName").value,

        totalFee:
            totalFee,

        feePaid:
            feePaid,

        balanceFee:
            balanceFee
    };
if(editingFeesId !== null) {

    await fetch(
        `http://localhost:8081/fees/${editingFeesId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(fees)
        }
    );

    editingFeesId = null;

} else {

    await fetch(
        "http://localhost:8081/fees",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(fees)
        }
    );
}

    document.getElementById("studentUsn").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("totalFee").value = "";
    document.getElementById("feePaid").value = "";

    loadFees();
}

async function loadFees() {

    const response =
        await fetch("http://localhost:8081/fees");

    const fees =
        await response.json();

    document.getElementById("feesCount").innerText =
        fees.length;

    const feesList =
        document.getElementById("feesList");

    feesList.innerHTML = "";

    fees.forEach(fee => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${fee.id}</td>
            <td>${fee.studentUsn}</td>
            <td>${fee.studentName}</td>
            <td>${fee.totalFee}</td>
            <td>${fee.feePaid}</td>
            <td>${fee.balanceFee}</td>
<td>
    <button class="btn btn-warning btn-sm"
        onclick="editFees(
            ${fee.id},
            '${fee.studentUsn}',
            '${fee.studentName}',
            ${fee.totalFee},
            ${fee.feePaid}
        )">
        Edit
    </button>

    <button class="btn btn-danger btn-sm"
        onclick="deleteFees(${fee.id})">
        Delete
    </button>
</td>
        `;

        feesList.appendChild(row);
    });
}

async function deleteFees(id) {

    await fetch(
        `http://localhost:8081/fees/${id}`,
        {
            method: "DELETE"
        }
    );

    loadFees();
}

function searchFees() {

    let input = document.getElementById("search").value.toUpperCase();

    let table = document.getElementById("feesList");

    let tr = table.getElementsByTagName("tr");

    for (let i = 0; i < tr.length; i++) {

        let td = tr[i].getElementsByTagName("td")[1];

        if (td) {

            let txtValue = td.textContent || td.innerText;

            if (txtValue.toUpperCase().indexOf(input) > -1) {

                tr[i].style.display = "";

            } else {

                tr[i].style.display = "none";
            }
        }
    }
}

function searchUSN() {
    searchFees();
}

loadFees();