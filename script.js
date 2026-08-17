var nameinput = document.getElementById("name");
var emailinput = document.getElementById("email");
var messageinput = document.getElementById("message");

var e1 = document.getElementById("e1");
var e2 = document.getElementById("e2");
var e3 = document.getElementById("e3");

var form = document.getElementById("contactform");

var errormsg = document.getElementById("errormsg");
var successmsg = document.getElementById("successmsg");

function checkname(name, error) {
    if (name.value.trim() === "") {
        error.innerHTML = "Enter your name";
        return false;
    } else {
        error.innerHTML = "";
        return true;
    }
}

function checkemail(email, error) {
    var emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        error.innerHTML = "Enter your email";
        return false;
    } else if (!emailpattern.test(email.value.trim())) {
        error.innerHTML = "Enter a valid email address";
        return false;
    } else {
        error.innerHTML = "";
        return true;
    }
}

function checkmessage(message, error) {
    if (message.value.trim() === "") {
        error.innerHTML = "Enter your message";
        return false;
    } else if (message.value.trim().length < 10) {
        error.innerHTML = "Message must contain at least 10 characters";
        return false;
    } else {
        error.innerHTML = "";
        return true;
    }
}

nameinput.addEventListener("input", function () {
    checkname(nameinput, e1);
});

emailinput.addEventListener("input", function () {
    checkemail(emailinput, e2);
});

messageinput.addEventListener("input", function () {
    checkmessage(messageinput, e3);
});

function validation() {
    var namevalid = checkname(nameinput, e1);
    var emailvalid = checkemail(emailinput, e2);
    var messagevalid = checkmessage(messageinput, e3);

    return namevalid && emailvalid && messagevalid;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    errormsg.innerHTML = "";
    successmsg.innerHTML = "";

    if (validation()) {
        successmsg.innerHTML = "✓ Message sent successfully!";

        form.reset();

        e1.innerHTML = "";
        e2.innerHTML = "";
        e3.innerHTML = "";
    } else {
        errormsg.innerHTML = "Please enter valid details.";
    }
});