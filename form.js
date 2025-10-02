document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    let name = document.getElementById("name").value.trim().toUpperCase();
    let email = document.getElementById("email").value.trim().toUpperCase();
    let password = document.getElementById("password").value.trim().toUpperCase();
    let phone = document.getElementById("phone").value.trim().toUpperCase();
    const formData = {
        name: name,
        email: email,
        password: password,
        phone: phone,
    };
    console.log(formData);
    
});