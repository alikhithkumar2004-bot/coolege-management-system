let editingCourseId = null;

async function addCourse() {

    const course = {

        courseCode: document.getElementById("courseCode").value,
        courseName: document.getElementById("courseName").value,
        duration: document.getElementById("duration").value,
        credits: document.getElementById("credits").value,
        department: document.getElementById("department").value
    };

    if (editingCourseId !== null) {

        await fetch(
            `http://localhost:8081/courses/${editingCourseId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(course)
            }
        );

        editingCourseId = null;

    } else {

        await fetch(
            "http://localhost:8081/courses",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(course)
            }
        );
    }

    document.getElementById("courseCode").value = "";
    document.getElementById("courseName").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("credits").value = "";
    document.getElementById("department").value = "";

    loadCourses();
}

async function loadCourses() {

    const response =
        await fetch("http://localhost:8081/courses");

    const courses =
        await response.json();

    document.getElementById("courseCount").innerText =
        courses.length;

    const courseList =
        document.getElementById("courseList");

    courseList.innerHTML = "";

    courses.forEach(course => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${course.id}</td>
            <td>${course.courseCode}</td>
            <td>${course.courseName}</td>
            <td>${course.duration}</td>
            <td>${course.credits}</td>
            <td>${course.department}</td>
            <td>
                <button class="btn btn-warning btn-sm"
                    onclick="editCourse(
                        ${course.id},
                        '${course.courseCode}',
                        '${course.courseName}',
                        '${course.duration}',
                        ${course.credits},
                        '${course.department}'
                    )">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteCourse(${course.id})">
                    Delete
                </button>
            </td>
        `;

        courseList.appendChild(row);
    });
}

function editCourse(
    id,
    courseCode,
    courseName,
    duration,
    credits,
    department
) {

    document.getElementById("courseCode").value = courseCode;
    document.getElementById("courseName").value = courseName;
    document.getElementById("duration").value = duration;
    document.getElementById("credits").value = credits;
    document.getElementById("department").value = department;

    editingCourseId = id;
}

async function deleteCourse(id) {

    await fetch(
        `http://localhost:8081/courses/${id}`,
        {
            method: "DELETE"
        }
    );

    loadCourses();
}

function searchCourses() {

    const searchText =
        document.getElementById("search")
        .value.toLowerCase();

    const rows =
        document.querySelectorAll("#courseList tr");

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

loadCourses();