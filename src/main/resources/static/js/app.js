
const API = "/api/v1/employees";

const employeeForm = document.getElementById("employeeForm");
const empNameInput = document.getElementById("empName");
const employeeTableBody = document.getElementById("employeeTableBody");

let editingEmployeeId = null;

// --------------------------------------------------
// 1. EMPLOYEE NAME VALIDATION USING addEventListener()
// --------------------------------------------------

// Block invalid characters immediately while typing.
empNameInput.addEventListener("beforeinput", function (event) {

    if (event.data && /[^a-zA-Z ]/.test(event.data)) {
        event.preventDefault();
    }

});

// Prevent invalid pasted text.
empNameInput.addEventListener("paste", function (event) {

    const pastedText = event.clipboardData.getData("text");

    if (/[^a-zA-Z ]/.test(pastedText)) {
        event.preventDefault();
        showMessage(
            "Only uppercase and lowercase English letters are allowed in Employee Name.",
            "danger"
        );
    }

});

// Extra protection for autofill and other input methods.
empNameInput.addEventListener("input", function () {

    const cleanedValue = this.value.replace(/[^a-zA-Z ]/g, "");

    if (this.value !== cleanedValue) {
        this.value = cleanedValue;
    }

});

// --------------------------------------------------
// 2. DISPLAY MESSAGE
// --------------------------------------------------

function showMessage(message, type) {

    const messageBox = document.getElementById("message");

    messageBox.textContent = message;
    messageBox.className = "alert alert-" + type;
    messageBox.classList.remove("d-none");

    setTimeout(function () {
        messageBox.classList.add("d-none");
    }, 3500);

}

// --------------------------------------------------
// 3. GET SELECTED GENDER
// --------------------------------------------------

function getSelectedGender() {

    const selectedGender = document.querySelector(
        'input[name="gender"]:checked'
    );

    return selectedGender ? selectedGender.value : "";

}

// --------------------------------------------------
// 4. LOAD ALL EMPLOYEES
// --------------------------------------------------

async function loadEmployees() {

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load employees.");
        }

        const employees = await response.json();

        displayEmployees(employees);

    } catch (error) {

        employeeTableBody.innerHTML =
            `<tr><td colspan="7">Error loading employees.</td></tr>`;

        showMessage(error.message, "danger");

    }

}

// --------------------------------------------------
// 5. DISPLAY EMPLOYEES IN TABLE
// --------------------------------------------------

function displayEmployees(employees) {

    employeeTableBody.innerHTML = "";

    if (!employees || employees.length === 0) {

        employeeTableBody.innerHTML =
            `<tr><td colspan="7">No employees found.</td></tr>`;

        return;

    }

    employees.forEach(function (employee) {

        const row = document.createElement("tr");

        const values = [
            employee.empNo,
            employee.empName,
            employee.doj,
            employee.experience + " Years",
            employee.gender,
            employee.bsalary
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-2";

        editButton.addEventListener("click", function () {
            editEmployee(employee.empNo);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "btn btn-danger btn-sm";

        deleteButton.addEventListener("click", function () {
            deleteEmployee(employee.empNo);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        employeeTableBody.appendChild(row);

    });

}

// --------------------------------------------------
// 6. ADD OR UPDATE EMPLOYEE
// --------------------------------------------------

employeeForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const empName = empNameInput.value.trim();
    const doj = document.getElementById("doj").value;
    const experience = document.getElementById("experience").value;
    const bsalary = document.getElementById("bsalary").value;
    const gender = getSelectedGender();

    // Validate employee name.
    if (!/^[a-zA-Z]+(?:[ ]+[a-zA-Z]+)*$/.test(empName)) {

        showMessage(
            "Employee Name must contain only English letters and spaces.",
            "danger"
        );

        empNameInput.focus();
        return;

    }

    // Validate gender.
    if (!gender) {

        showMessage("Please select Gender.", "danger");
        return;

    }

    // Validate experience.
    if (experience === "" || Number(experience) < 0 ||
        !Number.isInteger(Number(experience))) {

        showMessage("Enter a valid experience in whole years.", "danger");
        return;

    }

    // Validate salary.
    if (bsalary === "" || Number(bsalary) <= 0) {

        showMessage("Enter a valid basic salary.", "danger");
        return;

    }

    // Employee object.
    const employee = {
        empName: empName,
        doj: doj,
        experience: Number(experience),
        gender: gender,
        bsalary: Number(bsalary)
    };

    try {

        let response;

        if (editingEmployeeId !== null) {

            // UPDATE EMPLOYEE
            response = await fetch(API + "/" + editingEmployeeId, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

        } else {

            // ADD EMPLOYEE
            response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

        }

        if (!response.ok) {

            const errorText = await response.text();
            throw new Error(errorText || "Operation failed.");

        }

        if (editingEmployeeId !== null) {

            showMessage("Employee updated successfully!", "success");

        } else {

            showMessage("Employee added successfully!", "success");

        }

        clearForm();
        loadEmployees();

    } catch (error) {

        showMessage(error.message, "danger");

    }

});

// --------------------------------------------------
// 7. EDIT EMPLOYEE
// --------------------------------------------------

async function editEmployee(empNo) {

    try {

        const response = await fetch(API + "/" + empNo);

        if (!response.ok) {
            throw new Error("Employee not found.");
        }

        const employee = await response.json();

        editingEmployeeId = empNo;

        document.getElementById("empNo").value = employee.empNo;
        document.getElementById("empName").value = employee.empName;
        document.getElementById("doj").value = employee.doj;
        document.getElementById("experience").value = employee.experience;
        document.getElementById("bsalary").value = employee.bsalary;

        // Select the employee's existing gender radio button.
        const genderRadio = document.querySelector(
            `input[name="gender"][value="${employee.gender}"]`
        );

        if (genderRadio) {
            genderRadio.checked = true;
        }

        document.getElementById("formTitle").textContent =
            "Update Employee";

        document.getElementById("submitBtn").textContent =
            "Update Employee";

        document.getElementById("employeeForm").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        showMessage(error.message, "danger");

    }

}

// --------------------------------------------------
// 8. DELETE EMPLOYEE
// --------------------------------------------------

async function deleteEmployee(empNo) {

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {

        const response = await fetch(API + "/" + empNo, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete employee.");
        }

        showMessage("Employee deleted successfully!", "success");

        loadEmployees();

    } catch (error) {

        showMessage(error.message, "danger");

    }

}

// --------------------------------------------------
// 9. SEARCH BY NAME PREFIX
// --------------------------------------------------

document.getElementById("prefixBtn").addEventListener(
    "click",
    async function () {

        const letter = document.getElementById("prefixLetter").value.trim();

        if (!/^[a-zA-Z]$/.test(letter)) {

            showMessage("Enter one valid English letter.", "danger");
            return;

        }

        try {

            const response = await fetch(
                API + "/reports/prefix?letter=" + encodeURIComponent(letter)
            );

            if (!response.ok) {
                throw new Error("Prefix search failed.");
            }

            const employees = await response.json();
            displayEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");

        }

    }
);

// --------------------------------------------------
// 10. SEARCH BY MINIMUM EXPERIENCE
// --------------------------------------------------

document.getElementById("experienceBtn").addEventListener(
    "click",
    async function () {

        const years = document.getElementById("minExperience").value;

        if (years === "" || Number(years) < 0 ||
            !Number.isInteger(Number(years))) {

            showMessage("Enter valid experience in years.", "danger");
            return;

        }

        try {

            const response = await fetch(
                API + "/reports/experience?years=" + encodeURIComponent(years)
            );

            if (!response.ok) {
                throw new Error("Experience search failed.");
            }

            const employees = await response.json();
            displayEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");

        }

    }
);

// --------------------------------------------------
// 11. SEARCH BY MINIMUM SALARY
// --------------------------------------------------

document.getElementById("salaryBtn").addEventListener(
    "click",
    async function () {

        const minSalary = document.getElementById("minSalary").value;

        if (minSalary === "" || Number(minSalary) <= 0) {

            showMessage("Enter a valid minimum salary.", "danger");
            return;

        }

        try {

            const response = await fetch(
                API + "/reports/salary?minSalary=" +
                encodeURIComponent(minSalary)
            );

            if (!response.ok) {
                throw new Error("Salary search failed.");
            }

            const employees = await response.json();
            displayEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");

        }

    }
);

// --------------------------------------------------
// 12. SHOW ALL EMPLOYEES
// --------------------------------------------------

document.getElementById("showAllBtn").addEventListener(
    "click",
    loadEmployees
);

// --------------------------------------------------
// 13. CLEAR FORM
// --------------------------------------------------

function clearForm() {

    employeeForm.reset();

    editingEmployeeId = null;

    document.getElementById("empNo").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Employee";

    document.getElementById("submitBtn").textContent =
        "Add Employee";

}

// Clear button.
document.getElementById("resetBtn").addEventListener(
    "click",
    clearForm
);

// --------------------------------------------------
// 14. LOAD EMPLOYEES WHEN PAGE OPENS
// --------------------------------------------------

document.addEventListener("DOMContentLoaded", loadEmployees);
