let form = document.getElementById("studentForm");
let studentTable = document.getElementById("studentTable");
let students = JSON.parse(localStorage.getItem("students")) || [];
function displaystudents() {
    studentTable.innerHTML ="";
    students.forEach((student) => {
        let row = document.createElement("tr");
        let values =[
            student.firstname,
            student.lasttname,
            student.email,
            student.address,
            student.pincode,
            student.gender,
            student.state,
            student.country
        ];
        values.forEach((value) =>{
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell)
        });
        studentTable.appendChild(row);
    });
}

displaystudents();

form.addEventListener("submit",function(event){
    event.preventDefault();
    let firstname = document.getElementById("firstname").value;
    let lasttname = document.getElementById("lastname").value;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;
    let pincode = document.getElementById("pincode").value;
    let gender = document.querySelector('input[name="gender"]:checked').value;
    let state = document.getElementById("state").value;
    let country = document.getElementById("country").value;

    let student ={
        firstname:firstname,
        lasttname:lasttname,
        email:email,
        address:address,
        pincode:pincode,
        gender:gender,
        state:state,
        country:country
    };
    students.push(student);
    localStorage.setItem("students",JSON.stringify(students));
    displaystudents();
    form.reset();
});

let button = document.getElementById("clearBtn");
button.addEventListener("click",function(){
    localStorage.removeItem("students");
    students = [];
    displaystudents();
})