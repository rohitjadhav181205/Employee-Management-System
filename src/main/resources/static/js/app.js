
const API = "/api/v1/employees";

const form = document.getElementById("employeeForm");
const table = document.getElementById("employeeTable");
const messageBox = document.getElementById("message");


// Display messages
function showMessage(message, type = "success") {

    messageBox.innerHTML = "";

    const alert = document.createElement("div");
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    messageBox.appendChild(alert);
}


// Clear form
function clearForm() {

    form.reset();

    document.getElementById("empNo").value = "";

    document.getElementById("formHeading").textContent =
        "Add New Employee";

    document.getElementById("saveButton").textContent =
        "Save Employee";

    document.getElementById("cancelEdit").style.display =
        "none";
}


// Load all employees
async function loadEmployees() {

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        const employees = await response.json();

        renderEmployees(employees);

    } catch (error) {

        table.innerHTML =
            '<tr><td colspan="7">Error loading employees</td></tr>';

        showMessage(error.message, "danger");
    }
}


// Display employees
function renderEmployees(employees) {

    table.innerHTML = "";

    document.getElementById("employeeCount").textContent =
        employees.length;

    if (employees.length === 0) {

        table.innerHTML =
            '<tr><td colspan="7">No employees found</td></tr>';

        return;
    }

    employees.forEach(employee => {

        const row = document.createElement("tr");

        const values = [
            employee.empNo,
            employee.empName,
            employee.doj,
            employee.experience + " Years",
            employee.gender,
            Number(employee.bsalary).toFixed(2)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-2";

        editButton.addEventListener("click", () => {
            editEmployee(employee.empNo);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "btn btn-danger btn-sm";

        deleteButton.addEventListener("click", () => {
            deleteEmployee(employee.empNo);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });
}


// Add or update employee
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const empNo = document.getElementById("empNo").value;

    const experienceValue =
        document.getElementById("experience").value;

    const experience = Number(experienceValue);

    if (experienceValue.trim() === "" ||
        !Number.isInteger(experience) ||
        experience < 0) {

        showMessage(
            "Please enter valid experience in whole years.",
            "danger"
        );

        return;
    }

    const employee = {

        empName: document.getElementById("empName").value.trim(),

        doj: document.getElementById("doj").value,

        experience: experience,

        gender: document.getElementById("gender").value,

        bsalary: document.getElementById("bsalary").value

    };

    try {

        let response;

        if (empNo) {

            response = await fetch(`${API}/${empNo}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(employee)

            });

        } else {

            response = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(employee)

            });

        }

        if (!response.ok) {

            const errorData = await response.json().catch(() => null);

            const errorMessage =
                errorData?.message ||
                errorData?.detail ||
                "Unable to save employee. Check the entered details.";

            throw new Error(errorMessage);
        }

        showMessage(
            empNo
                ? "Employee updated successfully!"
                : "Employee added successfully!",
            "success"
        );

        clearForm();

        loadEmployees();

    } catch (error) {

        showMessage(error.message, "danger");

    }

});


// Edit employee
async function editEmployee(empNo) {

    try {

        const response = await fetch(`${API}/${empNo}`);

        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const employee = await response.json();

        document.getElementById("empNo").value =
            employee.empNo;

        document.getElementById("empName").value =
            employee.empName;

        document.getElementById("doj").value =
            employee.doj;

        document.getElementById("experience").value =
            employee.experience ?? "";

        document.getElementById("gender").value =
            employee.gender;

        document.getElementById("bsalary").value =
            employee.bsalary;

        document.getElementById("formHeading").textContent =
            "Edit Employee #" + employee.empNo;

        document.getElementById("saveButton").textContent =
            "Update Employee";

        document.getElementById("cancelEdit").style.display =
            "inline-block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        showMessage(error.message, "danger");

    }
}


// Delete employee
async function deleteEmployee(empNo) {

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${empNo}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete employee");
        }

        showMessage("Employee deleted successfully!", "success");

        loadEmployees();

    } catch (error) {

        showMessage(error.message, "danger");

    }
}


// Search by name prefix
async function searchByPrefix() {

    const letter = document.getElementById("prefix").value.trim();

    if (!letter) {
        showMessage("Please enter a name prefix.", "warning");
        return;
    }

    await searchEmployees(
        `${API}/reports/prefix?letter=${encodeURIComponent(letter)}`
    );
}


// Search by minimum experience
async function searchByExperience() {

    const yearsValue = document.getElementById("years").value;

    const years = Number(yearsValue);

    if (yearsValue.trim() === "" ||
        !Number.isInteger(years) ||
        years < 0) {

        showMessage("Please enter valid experience years.", "warning");
        return;
    }

    await searchEmployees(
        `${API}/reports/experience?years=${years}`
    );
}


// Search by minimum salary
async function searchBySalary() {

    const salaryValue = document.getElementById("minSalary").value;

    const salary = Number(salaryValue);

    if (salaryValue.trim() === "" ||
        !Number.isFinite(salary) ||
        salary < 0) {

        showMessage("Please enter a valid minimum salary.", "warning");
        return;
    }

    await searchEmployees(
        `${API}/reports/salary?minSalary=${salary}`
    );
}


// Common search function
async function searchEmployees(url) {

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const employees = await response.json();

        renderEmployees(employees);

        showMessage(
            employees.length + " employee(s) found.",
            "info"
        );

    } catch (error) {

        showMessage(error.message, "danger");

    }
}


// Load employees when page opens
document.addEventListener("DOMContentLoaded", loadEmployees);
