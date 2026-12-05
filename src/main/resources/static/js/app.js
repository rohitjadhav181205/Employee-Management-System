
const API = "/api/v1/employees";

document.addEventListener("DOMContentLoaded", function () {

    const employeeForm = document.getElementById("employeeForm");
    const empNameInput = document.getElementById("empName");
    const employeeTableBody = document.getElementById("employeeTableBody");

    let editingEmployeeId = null;

    // ==========================================
    // 1. EMPLOYEE NAME VALIDATION
    // ==========================================

    function sanitizeEmployeeName(value) {
        return value
            .replace(/[^a-zA-Z ]/g, "")
            .replace(/ {2,}/g, " ");
    }

    // Works with desktop, mobile and pasted input.
    if (empNameInput) {

        empNameInput.addEventListener("input", function () {
            const originalValue = this.value;
            const cursorPosition = this.selectionStart;

            const sanitizedValue = sanitizeEmployeeName(originalValue);

            if (originalValue !== sanitizedValue) {
                const removedCharacters =
                    originalValue.length - sanitizedValue.length;

                this.value = sanitizedValue;

                const newPosition = Math.max(
                    0,
                    cursorPosition - removedCharacters
                );

                this.setSelectionRange(newPosition, newPosition);
            }
        });

        // Validate again after mobile keyboard composition.
        empNameInput.addEventListener("compositionend", function () {
            this.value = sanitizeEmployeeName(this.value);
        });
    }

    function isValidEmployeeName(name) {
        return /^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(name);
    }

    // ==========================================
    // 2. DISPLAY MESSAGE
    // ==========================================

    function showMessage(message, type) {
        const messageBox = document.getElementById("message");

        if (!messageBox) return;

        messageBox.textContent = message;
        messageBox.className = "alert alert-" + type;
        messageBox.classList.remove("d-none");

        setTimeout(function () {
            messageBox.classList.add("d-none");
        }, 3500);
    }

    // ==========================================
    // 3. GET SELECTED GENDER
    // ==========================================

    function getSelectedGender() {
        const selectedGender = document.querySelector(
            'input[name="gender"]:checked'
        );

        return selectedGender ? selectedGender.value : "";
    }

    // ==========================================
    // 4. LOAD ALL EMPLOYEES
    // ==========================================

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
                '<tr><td colspan="7">Error loading employees.</td></tr>';

            showMessage(error.message, "danger");
        }
    }

    // ==========================================
    // 5. DISPLAY EMPLOYEES
    // ==========================================

    function displayEmployees(employees) {
        employeeTableBody.innerHTML = "";

        if (!employees || employees.length === 0) {
            employeeTableBody.innerHTML =
                '<tr><td colspan="7">No employees found.</td></tr>';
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
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.className = "btn btn-warning btn-sm me-2";

            editButton.addEventListener("click", function () {
                editEmployee(employee.empNo);
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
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

    // ==========================================
    // 6. ADD OR UPDATE EMPLOYEE
    // ==========================================

    employeeForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const empName = empNameInput.value.trim();
        const doj = document.getElementById("doj").value;
        const experience = document.getElementById("experience").value;
        const bsalary = document.getElementById("bsalary").value;
        const gender = getSelectedGender();

        // Employee name validation.
        if (!isValidEmployeeName(empName)) {
            showMessage(
                "Employee Name must contain only English letters and single spaces.",
                "danger"
            );

            empNameInput.focus();
            return;
        }

        if (!doj) {
            showMessage("Please select Date of Joining.", "danger");
            return;
        }

        if (
            experience === "" ||
            !Number.isInteger(Number(experience)) ||
            Number(experience) < 0
        ) {
            showMessage("Enter valid experience in whole years.", "danger");
            return;
        }

        if (
            bsalary === "" ||
            !Number.isFinite(Number(bsalary)) ||
            Number(bsalary) <= 0
        ) {
            showMessage("Enter a valid basic salary.", "danger");
            return;
        }

        if (!gender) {
            showMessage("Please select Gender.", "danger");
            return;
        }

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

                response = await fetch(API + "/" + editingEmployeeId, {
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
                const errorText = await response.text();
                throw new Error(errorText || "Employee operation failed.");
            }

            showMessage(
                editingEmployeeId !== null
                    ? "Employee updated successfully!"
                    : "Employee added successfully!",
                "success"
            );

            clearForm();
            await loadEmployees();

        } catch (error) {
            showMessage(error.message, "danger");
        }
    });

    // ==========================================
    // 7. EDIT EMPLOYEE
    // ==========================================

    async function editEmployee(empNo) {
        try {
            const response = await fetch(API + "/" + empNo);

            if (!response.ok) {
                throw new Error("Employee not found.");
            }

            const employee = await response.json();

            editingEmployeeId = empNo;

            document.getElementById("empNo").value = employee.empNo;
            empNameInput.value = employee.empName;
            document.getElementById("doj").value = employee.doj;
            document.getElementById("experience").value =
                employee.experience;
            document.getElementById("bsalary").value = employee.bsalary;

            document.querySelectorAll('input[name="gender"]').forEach(
                function (radio) {
                    radio.checked =
                        radio.value.toLowerCase() ===
                        String(employee.gender || "").toLowerCase();
                }
            );

            document.getElementById("formTitle").textContent =
                "Update Employee";

            document.getElementById("submitBtn").textContent =
                "Update Employee";

            employeeForm.scrollIntoView({ behavior: "smooth" });

        } catch (error) {
            showMessage(error.message, "danger");
        }
    }

    // ==========================================
    // 8. DELETE EMPLOYEE
    // ==========================================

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
            await loadEmployees();

        } catch (error) {
            showMessage(error.message, "danger");
        }
    }

    // ==========================================
    // 9. SEARCH BY NAME PREFIX
    // ==========================================

    document.getElementById("prefixBtn").addEventListener(
        "click",
        async function () {

            const letter =
                document.getElementById("prefixLetter").value.trim();

            if (!/^[a-zA-Z]$/.test(letter)) {
                showMessage("Enter one valid English letter.", "danger");
                return;
            }

            try {
                const response = await fetch(
                    API + "/reports/prefix?letter=" +
                    encodeURIComponent(letter)
                );

                if (!response.ok) {
                    throw new Error("Prefix search failed.");
                }

                displayEmployees(await response.json());

            } catch (error) {
                showMessage(error.message, "danger");
            }
        }
    );

    // ==========================================
    // 10. SEARCH BY MINIMUM EXPERIENCE
    // ==========================================

    document.getElementById("experienceBtn").addEventListener(
        "click",
        async function () {

            const years =
                document.getElementById("minExperience").value;

            if (
                years === "" ||
                !Number.isInteger(Number(years)) ||
                Number(years) < 0
            ) {
                showMessage("Enter valid minimum experience.", "danger");
                return;
            }

            try {
                const response = await fetch(
                    API + "/reports/experience?years=" +
                    encodeURIComponent(years)
                );

                if (!response.ok) {
                    throw new Error("Experience search failed.");
                }

                displayEmployees(await response.json());

            } catch (error) {
                showMessage(error.message, "danger");
            }
        }
    );

    // ==========================================
    // 11. SEARCH BY MINIMUM SALARY
    // ==========================================

    document.getElementById("salaryBtn").addEventListener(
        "click",
        async function () {

            const minSalary =
                document.getElementById("minSalary").value;

            if (
                minSalary === "" ||
                !Number.isFinite(Number(minSalary)) ||
                Number(minSalary) <= 0
            ) {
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

                displayEmployees(await response.json());

            } catch (error) {
                showMessage(error.message, "danger");
            }
        }
    );

    // ==========================================
    // 12. SHOW ALL EMPLOYEES
    // ==========================================

    document.getElementById("showAllBtn").addEventListener(
        "click",
        loadEmployees
    );

    // ==========================================
    // 13. CLEAR FORM
    // ==========================================

    function clearForm() {
        employeeForm.reset();

        editingEmployeeId = null;

        document.getElementById("empNo").value = "";

        document.getElementById("formTitle").textContent =
            "Add New Employee";

        document.getElementById("submitBtn").textContent =
            "Add Employee";
    }

    document.getElementById("resetBtn").addEventListener(
        "click",
        clearForm
    );

    // ==========================================
    // 14. INITIAL LOAD
    // ==========================================

    loadEmployees();

});
