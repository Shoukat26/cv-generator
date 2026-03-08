function generateCV(){

document.getElementById("cv-name").innerHTML =
document.getElementById("name").value;

document.getElementById("cv-email").innerHTML =
document.getElementById("email").value;

document.getElementById("cv-phone").innerHTML =
document.getElementById("phone").value;

document.getElementById("cv-address").innerHTML =
document.getElementById("address").value;

document.getElementById("cv-education").innerHTML =
document.getElementById("education").value;

document.getElementById("cv-skills").innerHTML =
document.getElementById("skills").value;

}

function printCV(){
window.print();
}