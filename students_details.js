document.addEventListener("DOMContentLoaded", () => {
    // FUNCTION to render d student table
    function renderStudentTable() {
        const tableBody = document.getElementById("student-table-body")
        if (!tableBody){
            console.error("Student table body element not found")
            return
        }
        tableBody.innerHTML = ""
        const students = JSON.parse(localStorage.getItem("students")) || []
        students.forEach((student) => {
            const row = document.createElement("tr")
            row.innerHTML = `
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>
            <td>${student.email}</td>
            <td>${student.phoneNumber}</td>
            <td>${student.state}</td>
            <td>${student.address}</td>
            <td>${student.gender}</td>
            <td>${student.dob}</td>
            <td>${student.program}</td>
            <td>${student.price}</td>
            <td>${student.start_date}</td>
            <td>${student.end_date}</td>
            `;
            tableBody.appendChild(row)
        })
    }
    // function to initialize a page
    function initializePage(){
        //render student table
        renderStudentTable
    }
    initializePage(33)
})