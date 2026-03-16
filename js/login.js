/*
This file sends login credentials to backend
and redirects to courses page if login succeeds.
*/

document.getElementById("loginForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const res = await fetch("http://localhost:5000/api/students/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if (result.student) {
        window.location = "courses.html";
    } else {
        alert("Login Failed");
    }

});