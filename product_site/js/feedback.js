
var form = document.getElementById('feedback-form');
var username = document.getElementById("username");
var message = document.getElementById("message");

username.addEventListener("focus", function(){
    message.textContent = "Please enter your Username.";
});

username.addEventListener("blur", function(){
    message.textContent = "Continue filling out the form.";
});

form.addEventListener("submit", function(event){
    event.preventDefault();
    alert("Thank you for your feedback, " + username.value + "!");
    form.reset();
    message.textContent = "";
});
