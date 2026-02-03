function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;

    if (name == "") {
        alert("Name cannot be empty");
        return false;
    }

    if (email == "") {
        alert("Email cannot be empty");
        return false;
    }

    if (mobile == "") {
        alert("Mobile number cannot be empty");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Invalid email format");
        return false;
    }

    let mobilePattern = /^[0-9]{10}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Mobile number must be 10 digits");
        return false;
    }

    alert("Form submitted successfully");
    return true;
}
