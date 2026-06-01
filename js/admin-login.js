function adminLogin() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    if (username === "admin" &&
        password === "admin123") {

        alert("Admin login successful!");

        window.location.href =
            "admin.html";

    } else {

        alert(
            "Invalid admin username or password."
        );
    }
}