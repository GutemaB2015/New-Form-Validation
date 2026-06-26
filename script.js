
const name_error = document.getElementById('name_error');
const phone_error = document.getElementById('phone_error');
const email_error = document.getElementById('email_error');
const comment_error = document.getElementById('comment_error');
const submit_error = document.getElementById('submit_error');
const successMessage = document.getElementById('successMessage');

const name_input = document.getElementById('name_input');
const phone_input = document.getElementById('phone_input');
const email_input = document.getElementById('email_input');
const comment_input = document.getElementById('comment_input');
const submitBtn = document.getElementById('submitBtn');

const name_regex = /^[A-Za-z]+\s[A-Za-z]+$/;
const phone_regex = /^[0-9]{10}$/;
const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function nameValidator() {
    const name_value = name_input.value;
    if (name_value === "") {
        name_error.innerHTML = "Name is required";
        return false;

    } else if (!name_regex.test(name_value)) {
        name_error.innerHTML = "Please insert full name";
        return false;

    } else {
        name_error.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        return true;
    }
}
function phoneValidator() {
    const phone_value = phone_input.value;
    if (phone_value === "") {
        phone_error.innerHTML = "Phone is required";
        return false;

    } else if (!phone_regex.test(phone_value)) {
        phone_error.innerHTML = "Phone number must be 10 digit";
        return false;

    } else {
        phone_error.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        return true;
    }
}
function emailValidator() {
    const email_value = email_input.value;
    if (email_value === "") {
        email_error.innerHTML = "Email is required";
        return false;

    } else if (!email_regex.test(email_value)) {
        email_error.innerHTML = "Please insert correct email format";
        return false;

    } else {
        email_error.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        return true;
    }
}
function commentValidator() {
    const comment_value = comment_input.value;
    const required = 35;
    const left = required - comment_value.length;

    if (comment_value === "") {
        comment_error.innerHTML = "Comment is required";
        return false;

    } else if (comment_value.length < required) {
        comment_error.innerHTML = left + " more characters are required";
        return false;

    } else {
        comment_error.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        return true;
    }
}
function submitValidator() {
    
    if (!nameValidator() || !phoneValidator() || !emailValidator() || !commentValidator()) {
        submit_error.innerHTML = "Please fill all the fields correctly before submitting";
        
        setTimeout(function () {
            submit_error.innerHTML = "";
            location.reload();
        }, 2000);

        return false;

    } else {
        successMessage.innerHTML = 'Form submitted successfully';
        
        setTimeout(function () {
            location.reload();
        }, 2000);

        return true;
    }
}
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    submitValidator();
    my_form.reset();
})

name_input.addEventListener('input', nameValidator);
phone_input.addEventListener('input', phoneValidator);
email_input.addEventListener('input', emailValidator);
comment_input.addEventListener('input', commentValidator);