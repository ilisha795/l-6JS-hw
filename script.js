function validate(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    console.log(email)
    const pass = document.getElementById("password").value;
    console.log(pass)
    const age = document.getElementById("age").value;
    const msgBox = document.getElementById("message");

    let message = "";
    if (email === "") {
        message = "Please enter an email.";
        msgBox.style.color = "red";
    } else if (pass === "") {
        message = "Please enter a password.";
        msgBox.style.color = "red";
    } else if (age === "") {
        message = "Please enter age.";
        msgBox.style.color = "green";
    } else if (age <18) {
        message = "You are too young to vote!"
        msgBox.style.color = "red"
    }
    else {
        message = "Continue to the next page to place your vote...";
        msgBox.style.color = "green";
    }
    msgBox.innerHTML = message;
}

document.getElementById("loginForm").onsubmit = validate;