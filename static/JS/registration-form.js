const registrationForm = document.querySelector("#registration-form");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.querySelector("#username").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phoneNumber = document.querySelector('#phone-number').value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#re-password").value;

    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });

    let isValid = true;

    if( username === ""){
        document.querySelector("#username-error").textContent = "Username is required.";
        isValid = false;
    }
    else if(username.length<4){
        document.querySelector("#username-error").textContent = "Username must contain at least 4 characters."
        isValid=false;
    }

    if(email===""){
        document.querySelector("#email-error").textContent = "Email is required.";
        isValid=false;
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        document.querySelector("#email-error").textContent = "Please enter a valid email address.";
        isValid=false;
    }

    if(phoneNumber === ""){
        document.querySelector('#phone-number-error').textContent = "Phone number is required.";
        isValid = false;
    }

    else if (phoneNumber.length<10){
        document.querySelector('#phone-number-error').textContent = "Phone number contain at least 10 numbers.";
        isValid = false;
    }

    if (password===""){
        document.querySelector("#password-error").textContent = "Password is required.";
        isValid=false;
    }
    else if(password.length<8){
        document.querySelector("#password-error").textContent = "Password must contain at least 8 characters.";
        isValid=false;
    }

    if(confirmPassword===""){
        document.querySelector("#re-password-error").textContent = "Please confirm you password.";
        isValid=false;
    }

    else if(confirmPassword!=password){
        document.querySelector("#re-password-error").textContent = "Passwords do not match."
        isValid=false;
    }

    if (isValid){
        registrationForm.submit();
    }
});