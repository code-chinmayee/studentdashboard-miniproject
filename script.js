function generateResult(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;

    let html = document.getElementById("html").value;
    let css = document.getElementById("css").value;
    let js = document.getElementById("js").value;

    // Name Validation
    if(name.length === 0){
        alert("Student Name cannot be empty");
        return;
    }

    if(name.length < 3){
        alert("Name should contain at least 3 characters");
        return;
    }

    // Email Validation
    if(!email.includes("@") || !email.includes(".")){
        alert("Email must contain @ and .");
        return;
    }

    // Phone Validation
    if(phone.length !== 10){
        alert("Phone Number must contain exactly 10 digits");
        return;
    }

    if(isNaN(phone)){
        alert("Phone Number must contain only numbers");
        return;
    }

    // Gender Validation
    let gender = "";
    let genders = document.getElementsByName("gender");

    for(let g of genders){
        if(g.checked){
            gender = g.value;
        }
    }

    if(gender === ""){
        alert("Please select Gender");
        return;
    }

    // Course Validation
    if(course === ""){
        alert("Please select a Course");
        return;
    }

    // Marks Validation
    if(html === ""){
        alert("HTML Marks cannot be empty");
        return;
    }

    if(css === ""){
        alert("CSS Marks cannot be empty");
        return;
    }

    if(js === ""){
        alert("JavaScript Marks cannot be empty");
        return;
    }

    if(isNaN(html) || isNaN(css) || isNaN(js)){
        alert("Marks must contain numbers only");
        return;
    }

    if(html < 0 || html > 100){
        alert("HTML Marks must be between 0 and 100");
        return;
    }

    if(css < 0 || css > 100){
        alert("CSS Marks must be between 0 and 100");
        return;
    }

    if(js < 0 || js > 100){
        alert("JavaScript Marks must be between 0 and 100");
        return;
    }

    html = Number(html);
    css = Number(css);
    js = Number(js);

    let total = html + css + js;
    let percentage = total / 3;

    let grade;

    if(percentage >= 90){
        grade = "A+";
    }
    else if(percentage >= 75){
        grade = "A";
    }
    else if(percentage >= 60){
        grade = "B";
    }
    else if(percentage >= 40){
        grade = "C";
    }
    else{
        grade = "Fail";
    }

    let status = percentage >= 40 ? "Pass" : "Fail";

    let student = {
        name,
        email,
        phone,
        gender,
        course,
        html,
        css,
        js,
        total,
        percentage: percentage.toFixed(2),
        grade,
        status
    };

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    updateStudentCount();

    alert("Student record saved successfully!");

    resetForm();

    document.getElementById("result").style.display = "none";
}

function resetForm(){

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";

    document.getElementById("course").selectedIndex = 0;

    document.getElementById("html").value = "";
    document.getElementById("css").value = "";
    document.getElementById("js").value = "";

    let genders = document.getElementsByName("gender");

    for(let g of genders){
        g.checked = false;
    }
}

function showSavedRecords(){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    if(students.length === 0){
        alert("No student records found!");
        return;
    }

    let output = `
    <h2>Saved Student Records</h2>

    <table>
        <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Grade</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
    `;

    students.forEach((student,index) => {

        output += `
        <tr>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${student.total}</td>
            <td>${student.percentage}%</td>
            <td>${student.grade}</td>
            <td>${student.status}</td>

            <td>
                <button onclick="viewResult(${index})">
                    View Result
                </button>
            </td>
        </tr>
        `;
    });

    output += `</table>`;

    document.getElementById("savedRecords").style.display = "block";
    document.getElementById("savedRecords").innerHTML = output;
}

function viewResult(index){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    let student = students[index];

    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>Student Result Card</h2>

        <p><b>Name:</b> ${student.name}</p>
        <p><b>Email:</b> ${student.email}</p>
        <p><b>Phone:</b> ${student.phone}</p>
        <p><b>Gender:</b> ${student.gender}</p>
        <p><b>Course:</b> ${student.course}</p>

        <hr><br>

        <p><b>HTML Marks:</b> ${student.html}</p>
        <p><b>CSS Marks:</b> ${student.css}</p>
        <p><b>JavaScript Marks:</b> ${student.js}</p>

        <br><hr><br>

        <p><b>Total Marks:</b> ${student.total}/300</p>
        <p><b>Percentage:</b> ${student.percentage}%</p>
        <p><b>Grade:</b> ${student.grade}</p>

        <p>
            <b>Status:</b>
            <span class="${student.status === 'Pass' ? 'pass' : 'fail'}">
                ${student.status}
            </span>
        </p>
    `;

    result.scrollIntoView({
        behavior:"smooth"
    });
}

function updateStudentCount(){

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    let countElement = document.getElementById("studentCount");

    if(countElement){
        countElement.innerText = students.length;
    }
}

window.onload = function(){
    updateStudentCount();
};