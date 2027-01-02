    const form = document.getElementById('form');
   
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const password2 = document.getElementById('password2');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const password2Error = document.getElementById('password2Error');

 function removeError(input, errorDiv){
    input.addEventListener("input", () => {
        errorDiv.innerText = "";

        input.classList.remove("error-border");
 });
}
    removeError(username, usernameError);
    removeError(email,  emailError);
    removeError(password,  passwordError);
    removeError(password2,  password2Error);

        form.addEventListener("submit",function(event){
            event.preventDefault();
    const u = username.value.trim();
    const e = email.value.trim();
    const p = password.value.trim();
    const p2 = password2.value.trim(); 

    let isValid = true;

        if (u === ""){
            usernameError.innerText = "Enter username";
            username.classList.add('error-border')
            isValid = false;
        } 

        if (e === ""){
             emailError.innerText = "Enter email";

             email.classList.add("error-border");
            isValid = false;
        } else if(!e.includes("@")|| ! e.includes(".")){
            emailError.innerText = "Invalid email format";

            email.classList.add("error-border");
            isValid = false;
        }


        if (p === ""){
             passwordError.innerText = "Enter password";
             password.classList.add("error-border");
            isValid = false;
        } else if(p.length < 6){
            passwordError.innerText = "Password must be 6 charecters";

            password.classList.add("error-border");
            isValid = false;
        }
         if (p2 === ""){
            password2Error.innerText = "Confirm your password";
            password2.classList.add("error-border");
            isValid = false;
         } else if(p !== p2){
            password2Error.innerText = "Password do not match";

            password2.classList.add("error-border");
            isValid = false;
         }
         if(isValid){
        alert("Signup Successfully");
 }
        });