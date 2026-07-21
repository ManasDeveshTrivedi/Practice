function login(){
    let username=
    document.getElementById("username").value.trim();
    let passowrd=
    document.getElementById("password").value.trim();
    let savedUsername=
    localStorage.getItem("username");
    let savedPassword=
    localStorage.getItem("password");
    if( username === savedUsername && passowrd === savedPassword){
        alert("Login Successful")
    }else{
        alert("Invalid ")
    }
}
function signUp(){
    window.location.href="signup.html"
}
function register(){
    let username=
    document.getElementById("username").value;
    let password=
    document.getElementById("password").value;
    let phone=
    document.getElementById("phone").value;
    localStorage.setItem("username",username);
    localStorage.setItem("password",password);
    if(username!="" && passowrd!="" && phone!="" ){
    alert("Sign Up Successful!");
}else{
    alert("Enter correct details");
}
    window.location.href="index.html";
}
