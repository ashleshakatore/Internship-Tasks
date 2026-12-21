
// ==========================================
// EMPLOYEE MANAGEMENT SYSTEM
// ==========================================

const API_URL = "/api/employees/";

// ==========================================
// HTML ELEMENTS
// ==========================================

const employeeTableBody = document.getElementById("employeeTableBody");

const totalEmployees = document.getElementById("totalEmployees");
const totalDepartments = document.getElementById("totalDepartments");

const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const sortEmployees = document.getElementById("sortEmployees");
const tableMessage = document.getElementById("tableMessage");

const employeeModal = document.getElementById("employeeModal");
const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");

const employeeForm = document.getElementById("employeeForm");
const modalTitle = document.getElementById("modalTitle");
const formError = document.getElementById("formError");
const saveEmployeeBtn = document.getElementById("saveEmployeeBtn");

// Form fields
const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const roleInput = document.getElementById("role");
const salaryInput = document.getElementById("salary");
const joinDateInput = document.getElementById("join_date");

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let employeeData = [];
let editingEmployeeId = null;

// ==========================================
// CSRF TOKEN
// ==========================================

function getCSRFToken() {
    const csrfInput = document.querySelector(
        '[name="csrfmiddlewaretoken"]'
    );

    if (csrfInput) {
        return csrfInput.value;
    }

    return "";
}

// ==========================================
// API REQUEST FUNCTION
// ==========================================

async function apiRequest(url, options = {}) {

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    const method = (options.method || "GET").toUpperCase();

    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
        headers["X-CSRFToken"] = getCSRFToken();
    }

    const response = await fetch(url, {
        ...options,
        headers,
        credentials: "same-origin"
    });

    if (!response.ok) {
        let errorData = {};

        try {
            errorData = await response.json();
        } catch {
            errorData = {};
        }

        const message = Object.entries(errorData)
            .map(([field, errors]) => {
                const detail = Array.isArray(errors)
                    ? errors.join(" ")
                    : typeof errors === "string"
                        ? errors
                        : JSON.stringify(errors);

                return `${field}: ${detail}`;
            })
            .join("\n");

        throw new Error(
            message || `Request failed. Status: ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// ==========================================
// FETCH EMPLOYEES
// ==========================================

async function fetchEmployees() {

    tableMessage.textContent = "Loading employees...";

    try {
        const data = await apiRequest(API_URL);

        employeeData = Array.isArray(data)
            ? data
            : (data.results || []);

        populateDepartmentFilter();
        applyEmployeeControls();
        updateStatistics();

        if (employeeData.length === 0) {
            tableMessage.textContent = "No employee records available.";
        } else {
            tableMessage.textContent =
                `Showing ${employeeData.length} employee(s).`;
        }

    } catch (error) {
        console.error("Fetch error:", error);

        tableMessage.textContent =
            "Unable to load employees. Please check the server.";

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-row">
                    Unable to load employee records.
                </td>
            </tr>
        `;
    }
}

// ==========================================
// DISPLAY EMPLOYEES
// ==========================================

function displayEmployees(employees) {

    employeeTableBody.innerHTML = "";

    if (employees.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.className = "empty-row";
        cell.textContent = "No matching employees found.";

        row.appendChild(cell);
        employeeTableBody.appendChild(row);
        return;
    }

    employees.forEach(employee => {

        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.department,
            employee.role,
            `₹${Number(employee.salary).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}`,
            formatDate(employee.join_date)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        // Actions column
        const actionsCell = document.createElement("td");
        const actionsDiv = document.createElement("div");

        actionsDiv.className = "action-buttons";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.id = employee.id;
        editButton.title = "Edit Employee";
        editButton.setAttribute("aria-label", "Edit employee");

        const editIcon = document.createElement("i");
        editIcon.className = "fa-solid fa-pen";
        editButton.appendChild(editIcon);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = employee.id;
        deleteButton.title = "Delete Employee";
        deleteButton.setAttribute("aria-label", "Delete employee");

        const deleteIcon = document.createElement("i");
        deleteIcon.className = "fa-solid fa-trash";
        deleteButton.appendChild(deleteIcon);

        actionsDiv.appendChild(editButton);
        actionsDiv.appendChild(deleteButton);

        actionsCell.appendChild(actionsDiv);
        row.appendChild(actionsCell);

        employeeTableBody.appendChild(row);
    });
}

// ==========================================
// FORMAT JOINING DATE
// ==========================================

function formatDate(dateValue) {

    if (!dateValue) {
        return "";
    }

    const [year, month, day] = dateValue.split("-");

    if (!year || !month || !day) {
        return dateValue;
    }

    return `${day}-${month}-${year}`;
}

// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    totalEmployees.textContent = employeeData.length;

    const departments = [
        ...new Set(
            employeeData
                .map(employee => employee.department.trim())
                .filter(Boolean)
                .map(department => department.toLowerCase())
        )
    ];

    totalDepartments.textContent = departments.length;
}

// ==========================================
// POPULATE DEPARTMENT FILTER
// ==========================================

function populateDepartmentFilter() {

    const selectedDepartment = departmentFilter.value;

    const departments = [
        ...new Map(
            employeeData
                .filter(employee => employee.department)
                .map(employee => {
                    const department = employee.department.trim();

                    return [
                        department.toLowerCase(),
                        department
                    ];
                })
        ).values()
    ];

    departments.sort((a, b) => a.localeCompare(b));

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department.toLowerCase();
        option.textContent = department;

        departmentFilter.appendChild(option);
    });

    if (
        departments.some(
            department =>
                department.toLowerCase() === selectedDepartment
        )
    ) {
        departmentFilter.value = selectedDepartment;
    }
}

// ==========================================
// SEARCH, FILTER AND SORT
// ==========================================

function applyEmployeeControls() {

    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedDepartment = departmentFilter.value.toLowerCase();
    const sortValue = sortEmployees.value;

    let filteredEmployees = [...employeeData];

    // Search
    if (searchValue) {

        filteredEmployees = filteredEmployees.filter(employee => {

            return [
                employee.id,
                employee.name,
                employee.department,
                employee.role,
                employee.salary,
                employee.join_date
            ].some(value =>
                String(value ?? "").toLowerCase().includes(searchValue)
            );
        });
    }

    // Department filter
    if (selectedDepartment) {

        filteredEmployees = filteredEmployees.filter(employee =>
            employee.department.toLowerCase() === selectedDepartment
        );
    }

    // Sorting
    switch (sortValue) {

        case "name-asc":
            filteredEmployees.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
            break;

        case "name-desc":
            filteredEmployees.sort((a, b) =>
                b.name.localeCompare(a.name)
            );
            break;

        case "salary-asc":
            filteredEmployees.sort((a, b) =>
                Number(a.salary) - Number(b.salary)
            );
            break;

        case "salary-desc":
            filteredEmployees.sort((a, b) =>
                Number(b.salary) - Number(a.salary)
            );
            break;

        case "date-new":
            filteredEmployees.sort((a, b) =>
                b.join_date.localeCompare(a.join_date)
            );
            break;

        case "date-old":
            filteredEmployees.sort((a, b) =>
                a.join_date.localeCompare(b.join_date)
            );
            break;
    }

    displayEmployees(filteredEmployees);

    tableMessage.textContent =
        `Showing ${filteredEmployees.length} of ${employeeData.length} employee(s).`;
}

// ==========================================
// SEARCH AND FILTER EVENT LISTENERS
// ==========================================

searchInput.addEventListener("input", applyEmployeeControls);

departmentFilter.addEventListener("change", applyEmployeeControls);

sortEmployees.addEventListener("change", applyEmployeeControls);

// ==========================================
// OPEN ADD EMPLOYEE MODAL
// ==========================================

addEmployeeBtn.addEventListener("click", function () {

    employeeForm.reset();

    editingEmployeeId = null;

    modalTitle.textContent = "Add New Employee";
    saveEmployeeBtn.textContent = "Save Employee";

    formError.textContent = "";

    employeeModal.classList.add("show");
    employeeModal.setAttribute("aria-hidden", "false");

    nameInput.focus();
});

// ==========================================
// OPEN EDIT EMPLOYEE MODAL
// ==========================================

function openEditModal(employee) {

    editingEmployeeId = employee.id;

    modalTitle.textContent = "Edit Employee";
    saveEmployeeBtn.textContent = "Update Employee";

    nameInput.value = employee.name;
    departmentInput.value = employee.department;
    roleInput.value = employee.role;
    salaryInput.value = employee.salary;
    joinDateInput.value = employee.join_date;

    formError.textContent = "";

    employeeModal.classList.add("show");
    employeeModal.setAttribute("aria-hidden", "false");

    nameInput.focus();
}

// ==========================================
// CLOSE MODAL
// ==========================================

function hideModal() {

    employeeModal.classList.remove("show");
    employeeModal.setAttribute("aria-hidden", "true");

    employeeForm.reset();

    editingEmployeeId = null;
    formError.textContent = "";

    modalTitle.textContent = "Add New Employee";
    saveEmployeeBtn.textContent = "Save Employee";
}

closeModal.addEventListener("click", hideModal);
cancelModal.addEventListener("click", hideModal);

// Close when clicking outside the modal
employeeModal.addEventListener("click", function (event) {

    if (event.target === employeeModal) {
        hideModal();
    }
});

// Close using Escape key
document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        employeeModal.classList.contains("show")
    ) {
        hideModal();
    }
});

// ==========================================
// ADD AND UPDATE EMPLOYEE
// ==========================================

employeeForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    formError.textContent = "";

    const employee = {
        name: nameInput.value.trim(),
        department: departmentInput.value.trim(),
        role: roleInput.value.trim(),
        salary: salaryInput.value,
        join_date: joinDateInput.value
    };

    // Frontend validation
    if (
        !employee.name ||
        !employee.department ||
        !employee.role ||
        !employee.salary ||
        !employee.join_date
    ) {
        formError.textContent = "Please fill in all the fields.";
        return;
    }

    if (Number(employee.salary) < 0) {
        formError.textContent = "Salary cannot be negative.";
        return;
    }

    const isEditing = editingEmployeeId !== null;

    const url = isEditing
        ? `${API_URL}${editingEmployeeId}/`
        : API_URL;

    const method = isEditing ? "PUT" : "POST";

    saveEmployeeBtn.disabled = true;
    saveEmployeeBtn.textContent = isEditing
        ? "Updating..."
        : "Saving...";

    try {

        await apiRequest(url, {
            method: method,
            body: JSON.stringify(employee)
        });

        alert(
            isEditing
                ? "Employee updated successfully!"
                : "Employee added successfully!"
        );

        hideModal();

        await fetchEmployees();

    } catch (error) {

        console.error("Save error:", error);
        formError.textContent = error.message;

    } finally {

        saveEmployeeBtn.disabled = false;

        saveEmployeeBtn.textContent = isEditing
            ? "Update Employee"
            : "Save Employee";
    }
});

// ==========================================
// EDIT AND DELETE BUTTON EVENTS
// ==========================================

employeeTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const employeeId = Number(button.dataset.id);
    const action = button.dataset.action;

    const employee = employeeData.find(
        item => Number(item.id) === employeeId
    );

    if (!employee) {
        return;
    }

    if (action === "edit") {
        openEditModal(employee);
    }

    if (action === "delete") {
        deleteEmployee(employeeId);
    }
});

// ==========================================
// DELETE EMPLOYEE
// ==========================================

async function deleteEmployee(employeeId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await apiRequest(`${API_URL}${employeeId}/`, {
            method: "DELETE"
        });

        alert("Employee deleted successfully!");

        await fetchEmployees();

    } catch (error) {

        console.error("Delete error:", error);

        alert("Unable to delete employee: " + error.message);
    }
}

// ==========================================
// INITIAL PAGE LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    fetchEmployees();
});
