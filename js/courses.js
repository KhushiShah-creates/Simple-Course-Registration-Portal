/*
This file loads courses from backend and dynamically
adds them to the HTML table using DOM manipulation.
*/

async function loadCourses() {

    const res = await fetch("http://localhost:5000/api/courses");
    const courses = await res.json();

    const table = document.getElementById("courseTable");

    courses.forEach(course => {

        const row = table.insertRow();

        row.insertCell(0).innerText = course.title;
        row.insertCell(1).innerText = course.description;

        const btn = document.createElement("button");
        btn.innerText = "Enroll";

        btn.onclick = async () => {

            await fetch("http://localhost:5000/api/enrollments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    studentId: "1",
                    courseId: course._id
                })
            });

            alert("Enrolled Successfully");

        };

        row.insertCell(2).appendChild(btn);

    });

}

loadCourses();