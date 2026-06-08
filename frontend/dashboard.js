async function loadCounts() {

    const students =
        await (await fetch("http://localhost:8081/students")).json();
    document.getElementById("studentCount").innerText =
        students.length;

    const faculty =
        await (await fetch("http://localhost:8081/faculty")).json();
    document.getElementById("facultyCount").innerText =
        faculty.length;

    const departments =
        await (await fetch("http://localhost:8081/departments")).json();
    document.getElementById("departmentCount").innerText =
        departments.length;

    const attendance =
        await (await fetch("http://localhost:8081/attendance")).json();
    document.getElementById("attendanceCount").innerText =
        attendance.length;

    const marks =
        await (await fetch("http://localhost:8081/marks")).json();
    document.getElementById("marksCount").innerText =
        marks.length;

    const results =
        await (await fetch("http://localhost:8081/results")).json();
    document.getElementById("resultCount").innerText =
        results.length;

    const courses =
        await (await fetch("http://localhost:8081/courses")).json();
    document.getElementById("courseCount").innerText =
        courses.length;

    const fees =
        await (await fetch("http://localhost:8081/fees")).json();
    document.getElementById("feesCount").innerText =
        fees.length;
}

loadCounts();