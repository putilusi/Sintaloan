
// =====================================
// SINTALEND - MAIN WEBSITE FUNCTIONS
// =====================================

console.log("SINTALEND SCRIPT LOADED:", Date.now());

// GET WEBSITE ELEMENTS
const landingPage = document.getElementById("landingPage");
const dashboardPage = document.getElementById("dashboardPage");
const mainMenu = document.getElementById("mainMenu");
const moduleMenu = document.getElementById("moduleMenu");


// =====================================
// PAGE NAVIGATION
// =====================================

// =====================================
// OPEN DASHBOARD
// =====================================

function startSystem() {
    landingPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    mainMenu.classList.remove("hidden");
    moduleMenu.classList.add("hidden");

    window.scrollTo(0, 0);
}

// =====================================
// RETURN TO LANDING PAGE
// =====================================

function goHome() {

    console.trace("WHO CALLED goHome()?");

    dashboardPage.classList.add("hidden");
    landingPage.classList.remove("hidden");

    mainMenu.classList.remove("hidden");
    moduleMenu.classList.add("hidden");

    window.scrollTo(0, 0);
}

// RETURN TO MAIN MENU
function backToMenu() {
    moduleMenu.classList.add("hidden");
    mainMenu.classList.remove("hidden");

    window.scrollTo(0, 0);
}


// =====================================
// DASHBOARD MODULES
// =====================================

const modules = {

    borrower: {
        icon: "👤",
        title: "Borrower Management",
        description: "Manage borrower information and eligibility.",

        options: [
            "Register Borrower",
            "Check Eligibility",
            "Search Borrower",
            "View Borrower",
            "Update Borrower",
            "View Loan History",
            "Return to Main Menu"
        ]
    },

    loan: {
        icon: "💰",
        title: "Loan Management",
        description: "Manage and monitor loan transactions.",

        options: [
            "Register Loan",
            "View All Loans",
            "Search Loan",
            "View Loan Summary",
            "Return to Main Menu"
        ]
    },

    payment: {
        icon: "💳",
        title: "Payment Center",
        description: "Manage borrower payments and loan balances.",

        options: [
            "Record Payment",
            "View Payment History",
            "Check Loan Balance",
            "Return to Main Menu"
        ]
    },

    monitoring: {
        icon: "📊",
        title: "Monitoring & Reports",
        description: "Monitor payment activities and lending records.",

        options: [
            "Weekly Payment Monitoring",
            "Overdue Payments",
            "Borrower Classification",
            "Delinquency Records",
            "Return to Main Menu"
        ]
    },

    files: {
        icon: "📁",
        title: "File Management",
        description: "Manage and maintain system files.",

        options: [
            "View File Status / Read CSV Records",
            "Save Records",
            "Update Records",
            "Handle Missing Files",
            "Return to Main Menu"
        ]
    }

};


// =====================================
// OPEN SELECTED MODULE
// =====================================


function openModule(moduleName) {

    const selectedModule = modules[moduleName];

    if (!selectedModule) {
        return;
    }

    mainMenu.classList.add("hidden");
    moduleMenu.classList.remove("hidden");

    const submenuHeading =
        document.querySelector(".submenu-heading");

    // Hide the old plain module heading
    submenuHeading.style.display = "none";

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.innerHTML = "";
    submenuOptions.classList.remove("borrower-dashboard");

    // Borrower Management dashboard
    if (moduleName === "borrower") {
        showBorrowerDashboard();
        window.scrollTo(0, 0);
        return;
    }

    // Redesigned dashboards for the other modules
    if (["loan", "payment", "monitoring", "files"].includes(moduleName)) {
        showOtherModuleDashboard(moduleName);
        window.scrollTo(0, 0);
        return;
    }

    window.scrollTo(0, 0);
}

// =====================================
// BORROWER MANAGEMENT DASHBOARD
// =====================================

function showBorrowerDashboard() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.add("borrower-dashboard");

    const borrowerOperations = [
        {
            icon: "📝",
            title: "Register Borrower",
            description: "Add a new borrower and record their information."
        },
        {
            icon: "🔍",
            title: "Search Borrower",
            description: "Find a borrower using their name or details."
        },
        {
            icon: "👥",
            title: "View Borrower",
            description: "Browse the registered borrower records."
        },
        {
            icon: "🛡️",
            title: "Check Eligibility",
            description: "Review a borrower's eligibility for a loan."
        },
        {
            icon: "✏️",
            title: "Update Borrower",
            description: "Edit and maintain borrower information."
        },
        {
            icon: "📋",
            title: "View Loan History",
            description: "Review previous loan transactions."
        }
    ];

    submenuOptions.innerHTML = `
        <div class="borrower-overview">

            <div class="borrower-welcome">
                <div>
                    <span class="borrower-eyebrow">
                        BORROWER RECORDS
                    </span>

                    <h2>Borrower Management</h2>

                    <p>
                        Organize borrower information and manage
                        borrower-related activities in one place.
                    </p>
                </div>

                <div class="borrower-welcome-icon">👤</div>
            </div>

            <div class="borrower-statistics">

                <div class="borrower-stat-card">
                    <span>👥</span>
                    <div>
                        <h3>—</h3>
                        <p>Total Borrowers</p>
                    </div>
                </div>

                <div class="borrower-stat-card">
                    <span>🛡️</span>
                    <div>
                        <h3>—</h3>
                        <p>Eligibility Checks</p>
                    </div>
                </div>

                <div class="borrower-stat-card">
                    <span>📋</span>
                    <div>
                        <h3>—</h3>
                        <p>Loan Records</p>
                    </div>
                </div>

            </div>

            <div class="borrower-section-heading">
                <div>
                    <h3>Borrower Operations</h3>
                    <p>Select an operation to continue.</p>
                </div>
            </div>

            <div class="borrower-operation-grid">

                ${borrowerOperations.map(operation => `
                    <button
                        class="borrower-operation-card"
                        data-operation="${operation.title}"
                    >
                        <span class="borrower-operation-icon">
                            ${operation.icon}
                        </span>

                        <h4>${operation.title}</h4>

                        <p>${operation.description}</p>

                        <span class="borrower-operation-link">
                            Open Operation →
                        </span>
                    </button>
                `).join("")}

            </div>

        </div>
    `;

    // Connect each operation card to its existing handler
    submenuOptions
        .querySelectorAll(".borrower-operation-card")
        .forEach(button => {

            button.addEventListener("click", function () {
                handleModuleOption(
                    this.dataset.operation
                );
            });

        });

}


// =====================================
// OTHER MODULE DASHBOARDS
// =====================================

function showOtherModuleDashboard(moduleName) {

    const submenuOptions =
        document.getElementById("submenuOptions");

    const selectedModule = modules[moduleName];

    const moduleDesign = {
        loan: {
            eyebrow: "LOAN OPERATIONS",
            icon: "💰",
            title: "Loan Management",
            description: "Organize loan applications, monitor loan records, and manage lending transactions."
        },

        payment: {
            eyebrow: "PAYMENT OPERATIONS",
            icon: "💳",
            title: "Payment Center",
            description: "Record borrower payments, review payment history, and monitor outstanding balances."
        },

        monitoring: {
            eyebrow: "SYSTEM MONITORING",
            icon: "📊",
            title: "Monitoring & Reports",
            description: "Monitor loan activities, review borrower classifications, and track overdue payments."
        },

        files: {
            eyebrow: "RECORDS MANAGEMENT",
            icon: "📁",
            title: "File Management",
            description: "Organize, maintain, and secure the system's CSV records and backup files."
        }
    };

    const design = moduleDesign[moduleName];

    if (!design || !selectedModule) return;

    submenuOptions.classList.add("borrower-dashboard");

    const operations = selectedModule.options.filter(
        option => option !== "Return to Main Menu"
    );

    const operationIcons = {
        "Register Loan": "📝",
        "View All Loans": "📋",
        "Search Loan": "🔍",
        "View Loan Summary": "📊",
        "Record Payment": "💳",
        "View Payment History": "📜",
        "Check Loan Balance": "💰",
        "Weekly Payment Monitoring": "📈",
        "Overdue Payments": "⚠️",
        "Borrower Classification": "👥",
        "Delinquency Records": "🚨",
        "View File Status": "📁",
        "Read CSV Records": "📄",
        "Save Records": "💾",
        "Update Records": "✏️",
        "Handle Missing Files": "🛠️"
    };

    submenuOptions.innerHTML = `
        <div class="borrower-overview">

            <div class="borrower-welcome">
                <div>
                    <span class="borrower-eyebrow">
                        ${design.eyebrow}
                    </span>

                    <h2>${design.title}</h2>

                    <p>${design.description}</p>
                </div>

                <div class="borrower-welcome-icon">
                    ${design.icon}
                </div>
            </div>

            <div class="borrower-section-heading">
                <div>
                    <h3>${design.title} Operations</h3>
                    <p>Select an operation to continue.</p>
                </div>
            </div>

            <div class="borrower-operation-grid">

                ${operations.map(operation => `
                    <button
                        class="borrower-operation-card"
                        data-operation="${operation}"
                    >
                        <span class="borrower-operation-icon">
                            ${operationIcons[operation] || "📌"}
                        </span>

                        <h4>${operation}</h4>

                        <p>Open this operation to manage your records.</p>

                        <span class="borrower-operation-link">
                            Open Operation →
                        </span>
                    </button>
                `).join("")}

            </div>

        </div>
    `;

    submenuOptions
        .querySelectorAll(".borrower-operation-card")
        .forEach(button => {

            button.addEventListener("click", function () {
                handleModuleOption(
                    this.dataset.operation
                );
            });

        });
}


// =====================================
// MODULE OPTION HANDLER
// =====================================

function handleModuleOption(option) {

    switch (option) {

        case "Register Borrower":
            showBorrowerForm();
            break;

        case "Check Eligibility":
            showCheckEligibility();
            break;

        case "Search Borrower":
            showSearchBorrower();
            break;

        case "View Borrower":
            showViewBorrower();
            break;

        case "Update Borrower":
            showUpdateBorrower();
            break;

        case "View Loan History":
            showBorrowerLoanHistory();
            break;

        case "Register Loan":
            showRegisterLoan();
            break;

        case "View All Loans":
            showAllLoans();
            break;

        case "Search Loan":
            showSearchLoan();
            break;

        case "View Loan Summary":
            showLoanSummary();
            break;

        case "Record Payment":
            showRecordPayment();
            break;

        case "View Payment History":
            showPaymentHistory();
            break;

        case "Check Loan Balance":
            showLoanBalance();
            break;

        case "Weekly Payment Monitoring":
            showWeeklyPaymentMonitoring();
            break;

        case "Overdue Payments":
            showOverduePayments();
            break;

        case "Borrower Classification":
            showBorrowerClassification();
            break;

        case "Delinquency Records":
            showDelinquencyRecords();
            break;

        case "View File Status / Read CSV Records":
            showFileStatus();
            break;

        case "Save Records":
            showSaveRecords();
            break;

        case "Update Records":
            showUpdateRecords();
            break;

        case "Handle Missing Files":
            showMissingFiles();
            break;

        default:
            showNotification("This feature is not available yet.");
    }

}



function showBorrowerForm() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>Register New Borrower</h2>
            <p>Enter the borrower's complete information below.</p>

            <form id="borrowerForm" novalidate>

                <label for="firstName">First Name</label>
                <input type="text" id="firstName"
                    placeholder="Enter first name" required>

                <label for="middleName">Middle Name</label>
                <input type="text" id="middleName"
                    placeholder="Enter middle name">

                <label class="na-option">
                    <input type="checkbox" id="noMiddleName">
                    No Middle Name (N/A)
                </label>

                <label for="lastName">Last Name</label>
                <input type="text" id="lastName"
                    placeholder="Enter last name" required>

                <label for="borrowerContact">Contact Number</label>
                <input type="tel" id="borrowerContact"
                    placeholder="09XXXXXXXXX"
                    maxlength="13" required>

                <label for="borrowerAddress">Address</label>
                <textarea id="borrowerAddress"
                    placeholder="Enter complete address"
                    required></textarea>

                <label for="weeklyIncome">Weekly Income (₱)</label>
                <input type="number" id="weeklyIncome"
                    placeholder="Enter weekly income"
                    min="0.01" step="0.01" required>

                <p id="borrowerError" class="borrower-error"></p>

                <button type="button"
                    class="primary-button"
                    id="registerBorrowerButton">
                    Register Borrower
                </button>

            </form>

            <button type="button" class="back-button"
                id="backToBorrowerOptions">
                ← Back to Borrower Options
            </button>

        </div>
    `;

    // GET FORM ELEMENTS
    const borrowerForm =
        document.getElementById("borrowerForm");

    const middleName =
        document.getElementById("middleName");

    const noMiddleName =
        document.getElementById("noMiddleName");

    const submitButton =
        document.getElementById("registerBorrowerButton");

    const errorMessage =
        document.getElementById("borrowerError");


    // PREVENT NORMAL FORM SUBMISSION
    borrowerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        event.stopPropagation();
    });


    // HANDLE NO MIDDLE NAME CHECKBOX
    noMiddleName.addEventListener("change", function() {

        middleName.disabled = this.checked;

        middleName.value = this.checked ? "N/A" : "";

        middleName.placeholder = this.checked
            ? "Not applicable"
            : "Enter middle name";

    });


    // RETURN TO BORROWER OPTIONS
    document.getElementById("backToBorrowerOptions")
        .addEventListener("click", function() {

            openModule("borrower");

        });


    // REGISTER BORROWER
    submitButton.addEventListener("click", async function(event) {

        event.preventDefault();
        event.stopPropagation();

        errorMessage.textContent = "";

        const firstName =
            document.getElementById("firstName").value.trim();

        const lastName =
            document.getElementById("lastName").value.trim();

        const finalMiddleName =
            middleName.value.trim() || "N/A";

        const contact =
            document.getElementById("borrowerContact").value.trim();

        const address =
            document.getElementById("borrowerAddress").value.trim();

        const weeklyIncome =
            document.getElementById("weeklyIncome").value.trim();


        // VALIDATE NAMES
        if (!firstName || !lastName) {

            errorMessage.textContent =
                "Please enter the first name and last name.";

            return;
        }

        const namePattern = /^[a-zA-ZÀ-ÿ\s'-]+$/;

        if (
            !namePattern.test(firstName) ||
            !namePattern.test(lastName) ||
            (finalMiddleName !== "N/A" &&
             !namePattern.test(finalMiddleName))
        ) {

            errorMessage.textContent =
                "Please enter valid names using letters only.";

            return;
        }


        // VALIDATE CONTACT NUMBER
        const cleanContact = contact.replace(/[\s-]/g, "");

        const validContact =
            /^09\d{9}$/.test(cleanContact) ||
            /^\+639\d{9}$/.test(cleanContact);

        if (!validContact) {

            errorMessage.textContent =
                "Please enter a valid Philippine mobile number.";

            return;
        }


        // VALIDATE ADDRESS
        if (!address) {

            errorMessage.textContent =
                "Please enter the borrower's address.";

            return;
        }


        // VALIDATE WEEKLY INCOME
        const income = Number(weeklyIncome);

        if (
            !weeklyIncome ||
            !Number.isFinite(income) ||
            income <= 0
        ) {

            errorMessage.textContent =
                "Please enter a valid weekly income greater than zero.";

            return;
        }


        // COMBINE FULL NAME
        const fullName =
            `${firstName} ${finalMiddleName} ${lastName}`;


        // DISABLE BUTTON WHILE REGISTERING
        submitButton.disabled = true;
        submitButton.textContent = "Registering...";


        try {

            // SEND DATA TO C++ BACKEND
            const response = await fetch(
                "https://sintalend-backend.onrender.com/borrowers",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "text/plain"
                    },

                    body: JSON.stringify({
                        name: fullName,
                        contact: cleanContact,
                        address: address,
                        weeklyIncome: income
                    })
                }
            );


            const message = await response.text();

            if (!response.ok) {
                throw new Error(message);
            }


            // REGISTRATION SUCCESSFUL
            console.log("Borrower registered successfully.");

            showNotification(message);


            // CLEAR FORM WITHOUT LEAVING THE PAGE
            borrowerForm.reset();

            middleName.disabled = false;

            middleName.placeholder = "Enter middle name";

            errorMessage.textContent = "";


        } catch (error) {

            console.error("Registration error:", error);

            errorMessage.textContent =
                "Registration failed: " + error.message;


        } finally {

            submitButton.disabled = false;

            submitButton.textContent = "Register Borrower";

        }

    });

}

// =====================================
// VIEW BORROWER RECORDS
// =====================================

async function showBorrowerRecords() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>Registered Borrowers</h2>
            <p>View all borrower records saved in SintaLend.</p>

            <p id="recordsMessage">Loading borrower records...</p>

            <div id="borrowerTableContainer"></div>

            <button type="button" class="back-button"
                id="backToBorrowerOptions">
                ← Back to Borrower Options
            </button>

        </div>
    `;

    document.getElementById("backToBorrowerOptions")
        .addEventListener("click", function () {
            openModule("borrower");
        });

    const recordsMessage =
        document.getElementById("recordsMessage");

    const tableContainer =
        document.getElementById("borrowerTableContainer");

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/borrowers"
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);

        if (rows.length <= 1) {
            recordsMessage.textContent =
                "No borrower records found.";
            return;
        }

        const headers = rows[0].split(",");

        const records = rows.slice(1);

        recordsMessage.textContent =
            "Total registered borrowers: " + records.length;

        const table = document.createElement("table");

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        headers.forEach(header => {
            const th = document.createElement("th");
            th.textContent = header.replace(/"/g, "");
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");

        records.forEach(record => {

            const columns =
                record.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)
                .filter(Boolean)
                .map(value => value.replace(/,$/, ""));

            const row = document.createElement("tr");

            columns.forEach(column => {

                const td = document.createElement("td");

                td.textContent = column
                    .replace(/^"/, "")
                    .replace(/"$/, "")
                    .replace(/""/g, '"');

                row.appendChild(td);

            });

            tbody.appendChild(row);

        });

        table.appendChild(tbody);
        tableContainer.appendChild(table);

    } catch (error) {

        console.error("View Borrower error:", error);

        recordsMessage.textContent =
            "Unable to load borrower records: " + error.message;

    }

}


// =====================================
// VIEW INDIVIDUAL BORROWER
// =====================================

async function showViewBorrower() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>View Borrower Information</h2>
            <p>Enter the Borrower ID to retrieve their information.</p>

            <input
                type="text"
                id="viewBorrowerID"
                placeholder="Enter Borrower ID (e.g. B001)"
            >

            <button type="button" class="primary-button"
                id="viewBorrowerButton">
                Search Borrower
            </button>

            <p id="viewBorrowerMessage"></p>

            <div id="viewBorrowerResult"></div>

            <button type="button" class="back-button"
                id="backToBorrowerOptions">
                ← Back to Borrower Options
            </button>

        </div>
    `;

    document.getElementById("backToBorrowerOptions")
        .addEventListener("click", function () {
            openModule("borrower");
        });

    document.getElementById("viewBorrowerButton")
        .addEventListener("click", searchBorrower);

    async function searchBorrower() {

        const borrowerID =
            document.getElementById("viewBorrowerID")
                .value.trim().toUpperCase();

        const message =
            document.getElementById("viewBorrowerMessage");

        const result =
            document.getElementById("viewBorrowerResult");

        result.innerHTML = "";

        if (!borrowerID) {
            message.textContent = "Please enter a Borrower ID.";
            return;
        }

        message.textContent = "Searching borrower...";

        try {

            const response = await fetch(
                `https://sintalend-backend.onrender.com/borrowers/${encodeURIComponent(borrowerID)}`
            );

            if (!response.ok) {
                throw new Error(await response.text());
            }

            const borrower = await response.json();

            message.textContent = "Borrower found successfully!";

            const details = [
                ["Borrower ID", borrower.borrowerID],
                ["Full Name", borrower.fullName],
                ["Contact", borrower.contact],
                ["Address", borrower.address],
                ["Weekly Income", "₱" + Number(borrower.weeklyIncome).toLocaleString("en-PH")],
                ["Eligibility", borrower.eligibility]
            ];

            const table = document.createElement("table");

            details.forEach(([label, value]) => {

                const row = document.createElement("tr");

                const heading = document.createElement("th");
                heading.textContent = label;

                const data = document.createElement("td");
                data.textContent = value;

                row.appendChild(heading);
                row.appendChild(data);

                table.appendChild(row);

            });

            result.appendChild(table);

            const historyHeading = document.createElement("h3");
            historyHeading.textContent = "Loan History";

            const historyMessage = document.createElement("p");
            historyMessage.textContent =
                "No loan records available yet.";

            result.appendChild(historyHeading);
            result.appendChild(historyMessage);

        } catch (error) {

            console.error("View Borrower error:", error);

            message.textContent =
                error.message.includes("404")
                    ? "No borrower found with that ID."
                    : "Unable to retrieve borrower: " + error.message;

        }
    }
}

// =====================================
// UPDATE BORROWER INFORMATION
// =====================================

function showUpdateBorrower() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>UPDATE BORROWER INFORMATION</h2>
            <p>Enter the Borrower ID to retrieve the borrower's current information.</p>

            <input type="text" id="updateBorrowerID"
                   placeholder="Enter Borrower ID (e.g. B001)">

            <button type="button" class="primary-button"
                id="findUpdateBorrower">
                Search Borrower
            </button>

            <div id="updateBorrowerDetails"></div>

            <button type="button" class="back-button"
                id="backToBorrowerOptions">
                ← Back to Borrower Options
            </button>

        </div>
    `;

    document.getElementById("backToBorrowerOptions")
        .addEventListener("click", function () {
            openModule("borrower");
        });

    document.getElementById("findUpdateBorrower")
        .addEventListener("click", searchForBorrower);

    async function searchForBorrower() {

        const borrowerID =
            document.getElementById("updateBorrowerID")
                .value.trim().toUpperCase();

        const details =
            document.getElementById("updateBorrowerDetails");

        if (!borrowerID) {
            details.textContent = "Please enter a Borrower ID.";
            return;
        }

        details.textContent = "Searching borrower...";

        try {

            const response = await fetch(
                `https://sintalend-backend.onrender.com/borrowers/${encodeURIComponent(borrowerID)}`
            );

            if (!response.ok) {
                throw new Error("Borrower not found.");
            }

            const borrower = await response.json();

            details.innerHTML = `
                <h3>Current Borrower Information</h3>

                <table>
                    <tr><td>Borrower ID</td><td>${borrower.borrowerID}</td></tr>
                    <tr><td>Full Name</td><td>${borrower.fullName}</td></tr>
                    <tr><td>Contact</td><td>${borrower.contact}</td></tr>
                    <tr><td>Address</td><td>${borrower.address}</td></tr>
                    <tr><td>Weekly Income</td><td>₱${Number(borrower.weeklyIncome).toLocaleString()}</td></tr>
                    <tr><td>Eligibility</td><td>${borrower.eligibility}</td></tr>
                </table>

                <hr>

                <h3>Edit Borrower Information</h3>

                <label>Select Information to Update</label>

                <select id="updateField">
                    <option value="fullName">Full Name</option>
                    <option value="contact">Contact</option>
                    <option value="address">Address</option>
                    <option value="weeklyIncome">Weekly Income</option>
                </select>

                <label>New Information</label>

                <input type="text" id="newBorrowerValue"
                       placeholder="Enter new information">

                <button type="button" class="primary-button"
                    id="saveBorrowerUpdate">
                    Save Changes
                </button>

                <p id="updateMessage"></p>
            `;

            document.getElementById("saveBorrowerUpdate")
                .addEventListener("click", async function () {

                    const field =
                        document.getElementById("updateField").value;

                    const newValue =
                        document.getElementById("newBorrowerValue").value.trim();

                    const message =
                        document.getElementById("updateMessage");

                    if (!newValue) {
                        message.textContent = "Please enter the new information.";
                        return;
                    }

                    if (field === "fullName" &&
                        !/^[A-Za-zÀ-ÿ ]+$/.test(newValue)) {
                        message.textContent = "Please enter a valid full name.";
                        return;
                    }

                    if (field === "contact" &&
                        !/^(09\d{9}|\+639\d{9})$/.test(newValue)) {
                        message.textContent = "Enter a valid Philippine mobile number.";
                        return;
                    }

                    if (field === "weeklyIncome" &&
                        (!/^\d+(\.\d{1,2})?$/.test(newValue) ||
                        Number(newValue) <= 0)) {
                        message.textContent = "Weekly income must be greater than zero.";
                        return;
                    }

                    if (!confirm("Are you sure you want to save these changes?")) {
                        return;
                    }

                    try {

                        const updateResponse = await fetch(
                            "https://sintalend-backend.onrender.com/borrowers/update",
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type": "text/plain"
                                },
                                body: JSON.stringify({
                                    borrowerID: borrower.borrowerID,
                                    field: field,
                                    newValue: newValue
                                })
                            }
                        );

                        const result = await updateResponse.text();

                        if (!updateResponse.ok) {
                            throw new Error(result);
                        }

                        message.textContent =
                            "Borrower information updated successfully!";

                        searchForBorrower();

                    } catch (error) {

                        message.textContent =
                            "Update failed: " + error.message;

                    }

                });

        } catch (error) {

            details.innerHTML = `<p>${error.message}</p>`;

        }

    }

}



 // =====================================
 // SEARCH BORROWER
 // =====================================


async function showSearchBorrower() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>Search Borrower</h2>
            <p>Search using the borrower's unique ID.</p>

            <input
                type="text"
                id="searchBorrowerInput"
                placeholder="Enter Borrower ID (e.g. B001)"
            >

            <button type="button" class="primary-button"
                id="searchBorrowerButton">
                Search
            </button>

            <p id="searchBorrowerMessage"></p>

            <div id="searchBorrowerResults"></div>

            <button type="button" class="back-button"
                id="backToBorrowerOptions">
                ← Back to Borrower Options
            </button>

        </div>
    `;

    document.getElementById("backToBorrowerOptions")
        .addEventListener("click", function () {
            openModule("borrower");
        });

    const searchInput =
        document.getElementById("searchBorrowerInput");

    document.getElementById("searchBorrowerButton")
        .addEventListener("click", searchRecords);

    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchRecords();
        }
    });

    async function searchRecords() {

        const searchValue =
            searchInput.value.trim().toUpperCase();

        const message =
            document.getElementById("searchBorrowerMessage");

        const results =
            document.getElementById("searchBorrowerResults");

        results.innerHTML = "";
        message.textContent = "";

        if (!searchValue) {
            message.textContent =
                "Please enter a Borrower ID.";
            return;
        }

        try {

            const response = await fetch(
                "https://sintalend-backend.onrender.com/borrowers"
            );

            if (!response.ok) {
                throw new Error(await response.text());
            }

            const csvText = await response.text();

            const rows = csvText.trim().split(/\r?\n/);

            // Read CSV fields, including quoted fields
            function parseCSVLine(line) {

                const columns = [];
                let value = "";
                let insideQuotes = false;

                for (let i = 0; i < line.length; i++) {

                    const character = line[i];

                    if (character === '"') {

                        if (insideQuotes && line[i + 1] === '"') {
                            value += '"';
                            i++;
                        } else {
                            insideQuotes = !insideQuotes;
                        }

                    } else if (character === "," && !insideQuotes) {

                        columns.push(value);
                        value = "";

                    } else {

                        value += character;

                    }
                }

                columns.push(value);

                return columns;
            }

            const records = rows.slice(1)
                .filter(row => row.trim());

            const matchingRecord = records.find(record => {

                const columns = parseCSVLine(record);

                const borrowerID =
                    columns[0].trim().toUpperCase();

                return borrowerID === searchValue;

            });

            if (!matchingRecord) {

                message.textContent =
                    "No borrower found with ID: " + searchValue;

                return;
            }

            const columns = parseCSVLine(matchingRecord);

            message.textContent = "Borrower found successfully!";

            const headers = [
                "Borrower ID",
                "Full Name",
                "Contact",
                "Address",
                "Weekly Income",
                "Eligibility"
            ];

            const table = document.createElement("table");

            const thead = document.createElement("thead");
            const headerRow = document.createElement("tr");

            headers.forEach(header => {

                const th = document.createElement("th");
                th.textContent = header;

                headerRow.appendChild(th);

            });

            thead.appendChild(headerRow);
            table.appendChild(thead);

            const tbody = document.createElement("tbody");
            const row = document.createElement("tr");

            headers.forEach((header, index) => {

                const td = document.createElement("td");

                td.textContent = columns[index] ?? "";

                row.appendChild(td);

            });

            tbody.appendChild(row);
            table.appendChild(tbody);

            results.appendChild(table);

        } catch (error) {

            console.error("Search Borrower error:", error);

            message.textContent =
                "Unable to search borrower: " + error.message;

        }

    }

}


// =====================================
// NOTIFICATION
// =====================================

let notificationTimer;

function showNotification(message) {

    const notification =
        document.getElementById("notification");

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(function () {
        notification.classList.remove("show");
    }, 3000);

}


// =====================================
// EXIT SYSTEM
// =====================================

function exitSystem() {

    const confirmExit = confirm(
        "Are you sure you want to exit SintaLend?"
    );

    if (confirmExit) {

        goHome();

        showNotification(
            "You have returned to the SintaLend home page."
        );

    }

}

// =====================================
// SINTALEND BACKEND CONNECTION
// =====================================

async function testBackendConnection() {

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/status"
        );

        if (!response.ok) {
            throw new Error("Backend request failed.");
        }

        const message = await response.text();

        showNotification(
            "Connected successfully! " + message
        );

        console.log("Backend response:", message);

    } catch (error) {

        console.error("Backend connection error:", error);

        showNotification(
            "Cannot connect to SintaLend Backend."
        );

    }

}

// Test connection to SintaLend C++ Backend
fetch("https://sintalend-backend.onrender.com/status")
    .then(response => response.text())
    .then(data => {
        console.log("Backend Connection:", data);
    })
    .catch(error => {
        console.log("Backend Connection Failed:", error);
    });


function showRegisterLoan() {

    const submenuOptions =
        document.getElementById("submenuOptions");

    submenuOptions.classList.remove("borrower-dashboard");

    submenuOptions.innerHTML = `
        <div class="borrower-form-container">

            <h2>REGISTER NEW LOAN</h2>
            <p>Enter the borrower's information and loan details.</p>

            <label>Borrower ID</label>
            <input type="text" id="loanBorrowerID"
                   placeholder="Enter Borrower ID (e.g. B001)">

            <label>Loan Amount (PHP)</label>
            <input type="number" id="loanAmount"
                   placeholder="Enter loan amount" min="1">

            <label>Interest Rate (%)</label>
            <input type="number" id="loanInterestRate"
                   placeholder="Enter interest rate" min="0" max="100" step="0.01">

            <label>Repayment Period (Weeks)</label>
            <input type="number" id="loanRepaymentPeriod"
                   placeholder="Enter number of weeks" min="1">

            <label>Loan Date</label>
            <input type="date" id="loanDate">

            <div id="loanPreview"></div>

            <button type="button" class="primary-button"
                    id="previewLoanButton">
                Calculate Loan
            </button>

            <button type="button" class="back-button"
                    id="backToLoanMenu">
                ← Back to Loan Options
            </button>

        </div>
    `;

    document.getElementById("backToLoanMenu")
        .addEventListener("click", function () {
            openModule("loan");
        });

    document.getElementById("previewLoanButton")
        .addEventListener("click", function () {

            const borrowerID =
                document.getElementById("loanBorrowerID").value.trim().toUpperCase();

            const loanAmount =
                Number(document.getElementById("loanAmount").value);

            const interestRate =
                Number(document.getElementById("loanInterestRate").value);

            const repaymentPeriod =
                Number(document.getElementById("loanRepaymentPeriod").value);

            const loanDate =
                document.getElementById("loanDate").value;

            const preview =
                document.getElementById("loanPreview");

            if (!borrowerID || !loanDate) {
                preview.textContent = "Please complete all fields.";
                return;
            }

            if (!Number.isFinite(loanAmount) || loanAmount <= 0) {
                preview.textContent = "Loan amount must be greater than zero.";
                return;
            }

            if (!Number.isFinite(interestRate) ||
                interestRate < 0 || interestRate > 100) {
                preview.textContent = "Interest rate must be between 0 and 100.";
                return;
            }

            if (!Number.isInteger(repaymentPeriod) ||
                repaymentPeriod <= 0) {
                preview.textContent = "Repayment period must be a positive whole number.";
                return;
            }

            const interest =
                loanAmount * (interestRate / 100);

            const totalPayable =
                loanAmount + interest;

            const weeklyPayment =
                totalPayable / repaymentPeriod;

            preview.innerHTML = `
                <h3>LOAN SUMMARY</h3>
                <p>Borrower ID: ${borrowerID}</p>
                <p>Loan Amount: ₱${loanAmount.toFixed(2)}</p>
                <p>Interest Rate: ${interestRate}%</p>
                <p>Interest: ₱${interest.toFixed(2)}</p>
                <p>Repayment Period: ${repaymentPeriod} weeks</p>
                <p>Loan Date: ${loanDate}</p>
                <p>Total Payable: ₱${totalPayable.toFixed(2)}</p>
                <p>Weekly Payment: ₱${weeklyPayment.toFixed(2)}</p>

                <button type="button" class="primary-button"
                        id="confirmLoanButton">
                    Confirm and Register Loan
                </button>
            `;

            document.getElementById("confirmLoanButton")
                .addEventListener("click", async function () {

                    if (!confirm("Are you sure you want to register this loan?")) {
                        return;
                    }

                    try {

                        const response = await fetch(
                            "https://sintalend-backend.onrender.com/loans",
                            {
                                method: "POST",
                                headers: {
                                "Content-Type": "text/plain"
                                     },
                                body: JSON.stringify({
                                    borrowerID,
                                    loanAmount,
                                    interestRate,
                                    repaymentPeriod,
                                    loanDate
                                })
                            }
                        );

                        const result = await response.text();

                        if (!response.ok) {
                            throw new Error(result);
                        }

                        preview.innerHTML += `
                            <p style="color: green;">
                                ${result}
                            </p>
                        `;

                    } catch (error) {

                        preview.innerHTML += `
                            <p style="color: red;">
                                Registration failed: ${error.message}
                            </p>
                        `;

                    }

                });

        });

}


async function showAllLoans()
{
    const container = document.getElementById("submenuOptions");

    container.innerHTML = `
        <div class="borrower-dashboard">

            <h2>LOAN RECORDS</h2>
            <p>View all registered loan records.</p>

            <div id="loanTableContainer">
                <p>Loading loan records...</p>
            </div>

            <button onclick="openModule('loan')">
                Back to Loan Management
            </button>

        </div>
    `;

    try
    {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok)
            throw new Error("Unable to retrieve loan records.");

        const loans = await response.json();

        const tableContainer = document.getElementById("loanTableContainer");

        if (loans.length === 0)
        {
            tableContainer.innerHTML = "<p>No loan records found.</p>";
            return;
        }

        let tableHTML = `
            <table class="borrower-table">
                <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Borrower ID</th>
                        <th>Loan Amount</th>
                        <th>Total Payable</th>
                        <th>Weekly Payment</th>
                        <th>Balance</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        loans.forEach(loan =>
        {
            let status = loan.status;

            tableHTML += `
                <tr>
                    <td>${loan.loanID}</td>
                    <td>${loan.borrowerID}</td>
                    <td>₱${Number(loan.loanAmount).toFixed(2)}</td>
                    <td>₱${Number(loan.totalPayable).toFixed(2)}</td>
                    <td>₱${Number(loan.weeklyPayment).toFixed(2)}</td>
                    <td>₱${Number(loan.balance).toFixed(2)}</td>
                    <td>${status}</td>
                </tr>
            `;
        });

        tableHTML += `
                </tbody>
            </table>
        `;

        tableContainer.innerHTML = tableHTML;
    }
    catch (error)
    {
        document.getElementById("loanTableContainer").innerHTML =
            `<p>${error.message}</p>`;
    }
}



function showSearchLoan() {

    const container = document.getElementById("submenuOptions");

    container.innerHTML = `
        <div class="module-content">

            <div class="module-screen-heading">
                <span>🔍</span>
                <h2>SEARCH LOAN RECORD</h2>
                <p>Find and review an existing loan using its Loan ID.</p>
            </div>

            <div class="form-group">
                <label for="searchLoanID">Loan ID</label>

                <input
                    type="text"
                    id="searchLoanID"
                    placeholder="Enter Loan ID (Example: L001)"
                >
            </div>

            <button onclick="findLoan()">
                🔍 Search Loan
            </button>

            <div id="loanSearchResult"></div>

            <button onclick="openModule('loan')" class="back-button">
                ← Back to Loan Management
            </button>

        </div>
    `;
}



async function findLoan()
{
    const loanID = document.getElementById("searchLoanID").value.trim().toUpperCase();
    const resultContainer = document.getElementById("loanSearchResult");

    if (!loanID)
    {
        resultContainer.innerHTML = "<p>Please enter a Loan ID.</p>";
        return;
    }

    resultContainer.innerHTML = "<p>Searching...</p>";

    try
    {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok)
            throw new Error("Unable to retrieve loan records.");

        const loans = await response.json();

        const loan = loans.find(item =>
            item.loanID.toUpperCase() === loanID
        );

        if (!loan)
        {
            resultContainer.innerHTML = "<p>Loan record not found.</p>";
            return;
        }

        resultContainer.innerHTML = `
            <div class="loan-details-container">

                <h3>LOAN DETAILS</h3>
                <p class="loan-details-subtitle">
                    Complete information about the selected loan record.
                </p>

                <table class="loan-details-table">
                    <tbody>
                        <tr>
                            <th>Loan ID</th>
                            <td>${loan.loanID}</td>
                        </tr>
                        <tr>
                            <th>Borrower ID</th>
                            <td>${loan.borrowerID}</td>
                        </tr>
                        <tr>
                            <th>Loan Amount</th>
                            <td>₱${loan.loanAmount.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Interest Rate</th>
                            <td>${loan.interestRate}%</td>
                        </tr>
                        <tr>
                            <th>Repayment Period</th>
                            <td>${loan.repaymentPeriod} weeks</td>
                        </tr>
                        <tr>
                            <th>Loan Date</th>
                            <td>${loan.loanDate}</td>
                        </tr>
                        <tr>
                            <th>Interest</th>
                            <td>₱${loan.interest.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Total Payable</th>
                            <td>₱${loan.totalPayable.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Weekly Payment</th>
                            <td>₱${loan.weeklyPayment.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Remaining Balance</th>
                            <td>₱${loan.balance.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Status</th>
                            <td>
                                <span class="loan-status">
                                    ${loan.status}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        `;
    }
    catch (error)
    {
        resultContainer.innerHTML = `<p>${error.message}</p>`;
    }
}



async function showLoanSummary()
{
    const container = document.getElementById("submenuOptions");

    container.innerHTML = `
        <div class="module-content">

            <div class="module-screen-heading">
                <span>📊</span>
                <h2>LOAN SUMMARY</h2>
                <p>Generate a detailed financial summary using a Loan ID.</p>
            </div>

            <div class="form-group">
                <label for="summaryLoanID">Loan ID</label>
                <input
                    type="text"
                    id="summaryLoanID"
                    placeholder="Enter Loan ID (Example: L001)"
                >
            </div>

            <button onclick="generateLoanSummary()">
                📊 View Loan Summary
            </button>

            <div id="loanSummaryResult"></div>

            <button onclick="openModule('loan')" class="back-button">
                ← Back to Loan Management
            </button>

        </div>
    `;
}


async function generateLoanSummary()
{
    const loanID = document.getElementById("summaryLoanID").value.trim().toUpperCase();
    const resultContainer = document.getElementById("loanSummaryResult");

    if (!loanID)
    {
        resultContainer.innerHTML = "<p>Please enter a Loan ID.</p>";
        return;
    }

    resultContainer.innerHTML = "<p>Generating loan summary...</p>";

    try
    {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok)
            throw new Error("Unable to retrieve loan records.");

        const loans = await response.json();

        const loan = loans.find(item =>
            item.loanID.toUpperCase() === loanID
        );

        if (!loan)
        {
            resultContainer.innerHTML = "<p>Loan record not found.</p>";
            return;
        }

        resultContainer.innerHTML = `
            <div class="loan-summary-card">

                <div class="loan-summary-header">
                    <h3>LOAN FINANCIAL SUMMARY</h3>
                    <span class="loan-status">${loan.status}</span>
                </div>

                <div class="loan-summary-info">
                    <p><strong>Loan ID:</strong> ${loan.loanID}</p>
                    <p><strong>Borrower ID:</strong> ${loan.borrowerID}</p>
                    <p><strong>Loan Date:</strong> ${loan.loanDate}</p>
                </div>

                <h4>LOAN BREAKDOWN</h4>

                <table class="loan-details-table">
                    <tbody>
                        <tr>
                            <th>Original Loan Amount</th>
                            <td>₱${loan.loanAmount.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Interest Rate</th>
                            <td>${loan.interestRate}%</td>
                        </tr>
                        <tr>
                            <th>Interest Amount</th>
                            <td>₱${loan.interest.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Total Payable</th>
                            <td>₱${loan.totalPayable.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>

                <h4>REPAYMENT DETAILS</h4>

                <table class="loan-details-table">
                    <tbody>
                        <tr>
                            <th>Repayment Period</th>
                            <td>${loan.repaymentPeriod} weeks</td>
                        </tr>
                        <tr>
                            <th>Weekly Payment</th>
                            <td>₱${loan.weeklyPayment.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <th>Remaining Balance</th>
                            <td>₱${loan.balance.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>

                <div class="loan-summary-total">
                    <span>OUTSTANDING BALANCE</span>
                    <h2>₱${loan.balance.toFixed(2)}</h2>
                </div>

            </div>
        `;
    }
    catch (error)
    {
        resultContainer.innerHTML = `<p>${error.message}</p>`;
    }
}

function showRecordPayment()
{
    const container = document.getElementById("submenuOptions");

    container.innerHTML = `
        <div class="module-content">

            <div class="module-screen-heading">
                <span>💳</span>
                <h2>RECORD PAYMENT</h2>
                <p>Enter the payment details to record a borrower's loan payment.</p>
            </div>

            <div class="payment-form-card">

                <div class="form-group">
                    <label for="paymentLoanID">Loan ID</label>
                    <input
                        type="text"
                        id="paymentLoanID"
                        placeholder="Enter Loan ID (Example: L001)"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="paymentAmount">Payment Amount (₱)</label>
                    <input
                        type="number"
                        id="paymentAmount"
                        placeholder="Enter payment amount"
                        min="0.01"
                        step="0.01"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="paymentDate">Payment Date</label>
                    <input
                        type="date"
                        id="paymentDate"
                        required
                    >
                </div>

                <button onclick="submitPayment()">
                    💳 Record Payment
                </button>

            </div>

            <div id="paymentResult"></div>

            <button onclick="openModule('payment')" class="back-button">
                ← Back to Payment Center
            </button>

        </div>
    `;
}


async function submitPayment()
{
    const loanID = document.getElementById("paymentLoanID").value.trim().toUpperCase();
    const amount = Number(document.getElementById("paymentAmount").value);
    const paymentDate = document.getElementById("paymentDate").value;

    const resultContainer = document.getElementById("paymentResult");

    if (!loanID || !paymentDate || !amount)
    {
        resultContainer.innerHTML =
            "<p>Please complete all payment fields.</p>";
        return;
    }

    if (amount <= 0)
    {
        resultContainer.innerHTML =
            "<p>Payment amount must be greater than zero.</p>";
        return;
    }

    resultContainer.innerHTML = "<p>Recording payment...</p>";

    try
    {
        const response = await fetch("https://sintalend-backend.onrender.com/payments", {
            method: "POST",
            headers: {
                "Content-Type": "text/plain"
            },
            body: JSON.stringify({
                loanID: loanID,
                amount: amount,
                paymentDate: paymentDate
            })
        });

        const result = await response.text();

        if (!response.ok)
            throw new Error(result);

        resultContainer.innerHTML = `
            <div class="payment-success-card">
                <span class="payment-success-icon">✓</span>
                <h3>PAYMENT SUCCESSFUL!</h3>
                <p>${result}</p>

                <div class="payment-confirmation-details">
                    <p><strong>Loan ID:</strong> ${loanID}</p>
                    <p><strong>Payment Amount:</strong> ₱${amount.toFixed(2)}</p>
                    <p><strong>Payment Date:</strong> ${paymentDate}</p>
                </div>
            </div>
        `;
    }
    catch (error)
    {
        resultContainer.innerHTML = `
            <div class="payment-error-card">
                <h3>PAYMENT FAILED</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}


// =====================================
// VIEW PAYMENT HISTORY
// =====================================

async function showPaymentHistory() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>PAYMENT HISTORY</h2>
            <p>View all recorded loan payments.</p>

            <div id="paymentHistoryResult">
                Loading payment records...
            </div>

            <button onclick="openModule('payment')">
                Back to Payment Center
            </button>
        </div>
    `;

    try {
        const response = await fetch("https://sintalend-backend.onrender.com/payments");

        if (!response.ok) {
            throw new Error("Unable to retrieve payment records.");
        }

        const csv = await response.text();
        const rows = csv.trim().split("\n");

        if (rows.length <= 1) {
            document.getElementById("paymentHistoryResult").innerHTML =
                "<p>No payment records found.</p>";
            return;
        }

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>Payment ID</th>
                        <th>Loan ID</th>
                        <th>Payment Date</th>
                        <th>Amount Paid</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (let i = 1; i < rows.length; i++) {
            const fields = rows[i].split(",");

            if (fields.length !== 4) continue;

            table += `
                <tr>
                    <td>${fields[0]}</td>
                    <td>${fields[1]}</td>
                    <td>${fields[2]}</td>
                    <td>₱${Number(fields[3]).toFixed(2)}</td>
                </tr>
            `;
        }

        table += `
                </tbody>
            </table>
        `;

        document.getElementById("paymentHistoryResult").innerHTML = table;

    } catch (error) {
        document.getElementById("paymentHistoryResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// CHECK LOAN BALANCE
// =====================================

async function showLoanBalance() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>CHECK LOAN BALANCE</h2>
            <p>Enter a Loan ID to check its remaining balance.</p>

            <input
                type="text"
                id="balanceLoanID"
                placeholder="Enter Loan ID (e.g. L001)"
            >

            <button onclick="findLoanBalance()">
                Check Balance
            </button>

            <div id="loanBalanceResult"></div>

            <button onclick="openModule('payment')">
                Back to Payment Center
            </button>
        </div>
    `;
}


// FIND LOAN BALANCE
async function findLoanBalance() {
    const loanID = document.getElementById("balanceLoanID").value.trim();
    const result = document.getElementById("loanBalanceResult");

    if (!loanID) {
        result.innerHTML = "<p>Please enter a Loan ID.</p>";
        return;
    }

    result.innerHTML = "<p>Checking loan balance...</p>";

    try {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok) {
            throw new Error("Unable to retrieve loan records.");
        }

        const loans = await response.json();

        const loan = loans.find(
            item => item.loanID.toLowerCase() === loanID.toLowerCase()
        );

        if (!loan) {
            result.innerHTML = "<p>Loan ID not found.</p>";
            return;
        }

        result.innerHTML = `
            <div class="loan-summary">
                <h3>LOAN BALANCE DETAILS</h3>
                <p><strong>Loan ID:</strong> ${loan.loanID}</p>
                <p><strong>Borrower ID:</strong> ${loan.borrowerID}</p>
                <p><strong>Original Loan Amount:</strong> ₱${Number(loan.loanAmount).toFixed(2)}</p>
                <p><strong>Total Payable:</strong> ₱${Number(loan.totalPayable).toFixed(2)}</p>
                <p><strong>Remaining Balance:</strong> ₱${Number(loan.balance).toFixed(2)}</p>
                <p><strong>Status:</strong> ${loan.status}</p>
            </div>
        `;

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
    }
}

// =====================================
// WEEKLY PAYMENT MONITORING
// =====================================

async function showWeeklyPaymentMonitoring() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>WEEKLY PAYMENT MONITORING</h2>
            <p>Monitor weekly installments and loan payments.</p>

            <div id="weeklyMonitoringResult">
                Loading loan records...
            </div>

            <button onclick="openModule('monitoring')">
                Back to Monitoring & Reports
            </button>
        </div>
    `;

    try {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok) {
            throw new Error("Unable to retrieve loan records.");
        }

        const loans = await response.json();

        if (loans.length === 0) {
            document.getElementById("weeklyMonitoringResult").innerHTML =
                "<p>No loan records found.</p>";
            return;
        }

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Borrower ID</th>
                        <th>Weekly Payment</th>
                        <th>Total Paid</th>
                        <th>Remaining Balance</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        loans.forEach(loan => {
            const totalPaid =
                Number(loan.totalPayable) - Number(loan.balance);

            table += `
                <tr>
                    <td>${loan.loanID}</td>
                    <td>${loan.borrowerID}</td>
                    <td>₱${Number(loan.weeklyPayment).toFixed(2)}</td>
                    <td>₱${totalPaid.toFixed(2)}</td>
                    <td>₱${Number(loan.balance).toFixed(2)}</td>
                    <td>${loan.status}</td>
                </tr>
            `;
        });

        table += `
                </tbody>
            </table>
        `;

        document.getElementById("weeklyMonitoringResult").innerHTML = table;

    } catch (error) {
        document.getElementById("weeklyMonitoringResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// OVERDUE PAYMENTS
// =====================================

async function showOverduePayments() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>OVERDUE PAYMENTS</h2>
            <p>View loans with unpaid weekly installments.</p>

            <div id="overdueResult">
                Checking overdue payments...
            </div>

            <button onclick="openModule('monitoring')">
                Back to Monitoring & Reports
            </button>
        </div>
    `;

    try {
        const response = await fetch("https://sintalend-backend.onrender.com/loans");

        if (!response.ok) {
            throw new Error("Unable to retrieve loan records.");
        }

        const loans = await response.json();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const overdueLoans = loans.filter(loan => {
            const balance = Number(loan.balance);
            const weeklyPayment = Number(loan.weeklyPayment);
            const totalPayable = Number(loan.totalPayable);
            const repaymentPeriod = Number(loan.repaymentPeriod);

            if (balance <= 0 || weeklyPayment <= 0) {
                return false;
            }

            const loanDate = new Date(loan.loanDate + "T00:00:00");

            if (isNaN(loanDate.getTime()) || loanDate >= today) {
                return false;
            }

            const elapsedDays = Math.floor(
                (today - loanDate) / (1000 * 60 * 60 * 24)
            );

            const installmentsDue = Math.min(
                Math.floor(elapsedDays / 7),
                repaymentPeriod
            );

            const expectedPayment = installmentsDue * weeklyPayment;
            const totalPaid = totalPayable - balance;

            return totalPaid < expectedPayment;
        });

        const result = document.getElementById("overdueResult");

        if (overdueLoans.length === 0) {
            result.innerHTML = "<p>No overdue payments found.</p>";
            return;
        }

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Borrower ID</th>
                        <th>Expected Payment</th>
                        <th>Total Paid</th>
                        <th>Remaining Balance</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        overdueLoans.forEach(loan => {
            const loanDate = new Date(loan.loanDate + "T00:00:00");
            const elapsedDays = Math.floor(
                (today - loanDate) / (1000 * 60 * 60 * 24)
            );

            const installmentsDue = Math.min(
                Math.floor(elapsedDays / 7),
                Number(loan.repaymentPeriod)
            );

            const expectedPayment =
                installmentsDue * Number(loan.weeklyPayment);

            const totalPaid =
                Number(loan.totalPayable) - Number(loan.balance);

            table += `
                <tr>
                    <td>${loan.loanID}</td>
                    <td>${loan.borrowerID}</td>
                    <td>₱${expectedPayment.toFixed(2)}</td>
                    <td>₱${totalPaid.toFixed(2)}</td>
                    <td>₱${Number(loan.balance).toFixed(2)}</td>
                    <td>Overdue</td>
                </tr>
            `;
        });

        table += `
                </tbody>
            </table>
        `;

        result.innerHTML = table;

    } catch (error) {
        document.getElementById("overdueResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// BORROWER CLASSIFICATION
// =====================================

async function showBorrowerClassification() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>BORROWER CLASSIFICATION</h2>
            <p>View borrowers according to their loan records.</p>

            <div id="classificationResult">
                Loading borrower records...
            </div>

            <button onclick="openModule('monitoring')">
                Back to Monitoring & Reports
            </button>
        </div>
    `;

    try {
        const [borrowerResponse, loanResponse] = await Promise.all([
            fetch("https://sintalend-backend.onrender.com/borrowers"),
            fetch("https://sintalend-backend.onrender.com/loans")
        ]);

        if (!borrowerResponse.ok || !loanResponse.ok) {
            throw new Error("Unable to retrieve records.");
        }

        const borrowerCSV = await borrowerResponse.text();
        const loans = await loanResponse.json();

        const rows = borrowerCSV.trim().split("\n");

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>Borrower ID</th>
                        <th>Full Name</th>
                        <th>Classification</th>
                    </tr>
                </thead>
                <tbody>
        `;

        for (let i = 1; i < rows.length; i++) {
            const fields = rows[i].match(/("([^"]|"")*"|[^,]*)(,|$)/g);

            if (!fields) continue;

            const values = fields
                .filter(field => field.length > 0)
                .map(field => field.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));

            if (values.length < 2) continue;

            const borrowerID = values[0];
            const fullName = values[1];

            const borrowerLoans = loans.filter(
                loan => loan.borrowerID === borrowerID
            );

            let classification;

            if (borrowerLoans.length === 0) {
                classification = "No Loan";
            } else if (
                borrowerLoans.every(loan => loan.status === "Fully Paid")
            ) {
                classification = "Fully Paid";
            } else {
                classification = "Active Borrower";
            }

            table += `
                <tr>
                    <td>${borrowerID}</td>
                    <td>${fullName}</td>
                    <td>${classification}</td>
                </tr>
            `;
        }

        table += `
                </tbody>
            </table>
        `;

        document.getElementById("classificationResult").innerHTML = table;

    } catch (error) {
        document.getElementById("classificationResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// DELINQUENCY RECORDS
// =====================================

async function showDelinquencyRecords() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>DELINQUENCY RECORDS</h2>
            <p>View borrowers with overdue weekly installments.</p>

            <div id="delinquencyResult">
                Loading delinquency records...
            </div>

            <button onclick="openModule('monitoring')">
                Back to Monitoring & Reports
            </button>
        </div>
    `;

    try {
        const [borrowerResponse, loanResponse] = await Promise.all([
            fetch("https://sintalend-backend.onrender.com/borrowers"),
            fetch("https://sintalend-backend.onrender.com/loans")
        ]);

        if (!borrowerResponse.ok || !loanResponse.ok) {
            throw new Error("Unable to retrieve records.");
        }

        const borrowerCSV = await borrowerResponse.text();
        const loans = await loanResponse.json();

        const borrowerRows = borrowerCSV.trim().split("\n");
        const borrowerNames = {};

        for (let i = 1; i < borrowerRows.length; i++) {
            const fields = borrowerRows[i].match(/("([^"]|"")*"|[^,]*)(,|$)/g);

            if (!fields) continue;

            const values = fields
                .filter(field => field.length > 0)
                .map(field => field.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));

            if (values.length >= 2) {
                borrowerNames[values[0]] = values[1];
            }
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const delinquentLoans = [];

        loans.forEach(loan => {
            const balance = Number(loan.balance);
            const weeklyPayment = Number(loan.weeklyPayment);
            const repaymentPeriod = Number(loan.repaymentPeriod);
            const totalPayable = Number(loan.totalPayable);

            if (balance <= 0 || weeklyPayment <= 0) return;

            const loanDate = new Date(loan.loanDate + "T00:00:00");

            if (isNaN(loanDate.getTime()) || loanDate >= today) return;

            const elapsedDays = Math.floor(
                (today - loanDate) / (1000 * 60 * 60 * 24)
            );

            const installmentsDue = Math.min(
                Math.floor(elapsedDays / 7),
                repaymentPeriod
            );

            const expectedPayment = installmentsDue * weeklyPayment;
            const totalPaid = totalPayable - balance;
            const overdueAmount = expectedPayment - totalPaid;

            if (overdueAmount > 0) {
                delinquentLoans.push({
                    loanID: loan.loanID,
                    borrowerID: loan.borrowerID,
                    borrowerName: borrowerNames[loan.borrowerID] || "Unknown",
                    expectedPayment,
                    totalPaid,
                    overdueAmount,
                    balance
                });
            }
        });

        const result = document.getElementById("delinquencyResult");

        if (delinquentLoans.length === 0) {
            result.innerHTML = "<p>No delinquency records found.</p>";
            return;
        }

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Borrower ID</th>
                        <th>Borrower Name</th>
                        <th>Expected Payment</th>
                        <th>Total Paid</th>
                        <th>Overdue Amount</th>
                        <th>Remaining Balance</th>
                    </tr>
                </thead>
                <tbody>
        `;

        delinquentLoans.forEach(loan => {
            table += `
                <tr>
                    <td>${loan.loanID}</td>
                    <td>${loan.borrowerID}</td>
                    <td>${loan.borrowerName}</td>
                    <td>₱${loan.expectedPayment.toFixed(2)}</td>
                    <td>₱${loan.totalPaid.toFixed(2)}</td>
                    <td>₱${loan.overdueAmount.toFixed(2)}</td>
                    <td>₱${loan.balance.toFixed(2)}</td>
                </tr>
            `;
        });

        table += `
                </tbody>
            </table>
        `;

        result.innerHTML = table;

    } catch (error) {
        document.getElementById("delinquencyResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// VIEW FILE STATUS
// =====================================

async function showFileStatus() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>FILE STATUS</h2>
            <p>Check the availability of SintaLend CSV files.</p>

            <div id="fileStatusResult">
                Checking files...
            </div>

            <button onclick="openModule('files')">
                Back to File Management
            </button>
        </div>
    `;

    try {
        const response = await fetch(
            "https://sintalend-backend.onrender.com/files/status"
        );

        if (!response.ok) {
            throw new Error("Unable to check file status.");
        }

        const files = await response.json();

        let table = `
            <table>
                <thead>
                    <tr>
                        <th>File Name</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;

        Object.entries(files).forEach(([filename, status]) => {
            table += `
                <tr>
                    <td>${filename}</td>
                    <td>${status}</td>
                </tr>
            `;
        });

        table += `
                </tbody>
            </table>
        `;

        document.getElementById("fileStatusResult").innerHTML = table;

    } catch (error) {
        document.getElementById("fileStatusResult").innerHTML =
            `<p>${error.message}</p>`;
    }
}

// =====================================
// SAVE RECORDS
// =====================================

async function showSaveRecords() {
    submenuOptions.innerHTML = `
        <div class="module-content">
            <h2>SAVE RECORDS</h2>
            <p>Create backup copies of all SintaLend CSV records.</p>

            <button onclick="createRecordsBackup()">
                Create Backup
            </button>

            <div id="backupResult"></div>

            <button onclick="openModule('files')">
                Back to File Management
            </button>
        </div>
    `;
}


// CREATE BACKUP
async function createRecordsBackup() {
    const result = document.getElementById("backupResult");

    result.innerHTML = "<p>Creating backups...</p>";

    try {
        const response = await fetch(
            "https://sintalend-backend.onrender.com/files/backup",
            {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        result.innerHTML = `
            <p>${message}</p>
            <p>Backup folder: backups/</p>
            <p>Files: borrowers.csv, loans.csv, payments.csv</p>
        `;

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
    }
}

// =====================================
// UPDATE RECORDS
// =====================================

function showUpdateRecords() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>UPDATE RECORDS</h2>

            <p>Select which CSV file you want to update.</p>

            <button onclick="showUpdateBorrowerRecords()">
                Update Borrower Records
            </button>

            <button onclick="showUpdateLoanRecords()">
                Update Loan Records
            </button>

            <button onclick="updatePaymentRecords()">
                Update Payment Records
            </button>

            <button onclick="openModule('files')">
                Back to File Management
            </button>

        </div>
    `;
}

// =====================================
// UPDATE BORROWER RECORDS
// =====================================

function showUpdateBorrowerRecords() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>UPDATE BORROWER RECORDS</h2>

            <p>Enter the Borrower ID of the record you want to update.</p>

            <input
                type="text"
                id="updateBorrowerID"
                placeholder="Example: B001"
            >

            <button onclick="loadBorrowerRecordForUpdate()">
                Search Borrower
            </button>

            <div id="updateBorrowerResult"></div>

            <button onclick="showUpdateRecords()">
                Back to Update Records
            </button>

        </div>
    `;
}

// SEARCH BORROWER RECORD FOR UPDATE

async function loadBorrowerRecordForUpdate() {

    const borrowerID = document
        .getElementById("updateBorrowerID")
        .value.trim();

    const result = document.getElementById("updateBorrowerResult");

    if (!borrowerID) {
        result.innerHTML = "<p>Please enter a Borrower ID.</p>";
        return;
    }

    result.innerHTML = "<p>Searching borrower...</p>";

    try {
        const response = await fetch(
            `https://sintalend-backend.onrender.com/borrowers/${encodeURIComponent(borrowerID)}`
        );

        if (!response.ok) {
            throw new Error("Borrower not found.");
        }

        const borrower = await response.json();

        result.innerHTML = `
    <h3>Borrower Found!</h3>

    <form onsubmit="saveUpdatedBorrower(event)">

        <label>Borrower ID</label>
        <input type="text" id="editBorrowerID"
            value="${borrower.borrowerID}" readonly>

        <label>Full Name</label>
        <input type="text" id="editFullName"
            value="${borrower.fullName}" required>

        <label>Contact</label>
        <input type="text" id="editContact"
            value="${borrower.contact}" required>

        <label>Address</label>
        <input type="text" id="editAddress"
            value="${borrower.address}" required>

        <label>Weekly Income</label>
        <input type="number" id="editWeeklyIncome"
            value="${borrower.weeklyIncome}" min="0" required>

        <button type="submit">Save Changes</button>

    </form>

    <div id="saveBorrowerResult"></div>
`;

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
    }
}

// =====================================
// SAVE UPDATED BORROWER
// =====================================


async function saveUpdatedBorrower(event) {

    event.preventDefault();

    const borrowerID = document.getElementById("editBorrowerID").value;

    const fields = [
    ["fullName", document.getElementById("editFullName").value.trim()],
    ["contact", document.getElementById("editContact").value.trim()],
    ["address", document.getElementById("editAddress").value.trim()],
    ["weeklyIncome", document.getElementById("editWeeklyIncome").value]
];

    const result = document.getElementById("saveBorrowerResult");

    try {

        for (const [field, newValue] of fields) {

            console.log("UPDATE DATA:", {
                borrowerID,
                field,
                newValue
            });

            const response = await fetch(
                "https://sintalend-backend.onrender.com/borrowers/update",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "text/plain"
                    },
                    body: JSON.stringify({
                        borrowerID: borrowerID,
                        field: field,
                        newValue: String(newValue)
                    })
                }
            );

            const message = await response.text();

            if (!response.ok) {
                throw new Error(message);
            }
        }

        result.innerHTML =
            "<p>Borrower information updated successfully!</p>";

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// UPDATE LOAN RECORDS
// =====================================

function showUpdateLoanRecords() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>UPDATE LOAN RECORDS</h2>

            <p>Enter the Loan ID of the record you want to update.</p>

            <input
                type="text"
                id="updateLoanID"
                placeholder="Example: L001"
            >

            <button onclick="loadLoanRecordForUpdate()">
                Search Loan
            </button>

            <div id="updateLoanResult"></div>

            <button onclick="showUpdateRecords()">
                Back to Update Records
            </button>

        </div>
    `;
}

// SEARCH LOAN RECORD FOR UPDATE

async function loadLoanRecordForUpdate() {

    const loanID = document
        .getElementById("updateLoanID")
        .value.trim();

    const result = document.getElementById("updateLoanResult");

    if (!loanID) {
        result.innerHTML = "<p>Please enter a Loan ID.</p>";
        return;
    }

    result.innerHTML = "<p>Searching loan...</p>";

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/loans"
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve loan records.");
        }

        const loans = await response.json();

        const loan = loans.find(
            item => item.loanID === loanID
        );

        if (!loan) {
            throw new Error("Loan not found.");
        }

        result.innerHTML = `
        <h3>Loan Found!</h3>

        <form onsubmit="saveUpdatedLoan(event)">

        <label>Loan ID</label>
        <input type="text" id="editLoanID"
            value="${loan.loanID}" readonly>

        <label>Borrower ID</label>
        <input type="text" id="editLoanBorrowerID"
            value="${loan.borrowerID}" readonly>

        <label>Loan Amount</label>
        <input type="number" id="editLoanAmount"
            value="${loan.loanAmount}" min="0.01" step="0.01" required>

        <label>Interest Rate (%)</label>
        <input type="number" id="editLoanInterestRate"
            value="${loan.interestRate}" min="0" max="100" step="0.01" required>

        <label>Repayment Period (Weeks)</label>
        <input type="number" id="editLoanPeriod"
            value="${loan.repaymentPeriod}" min="1" step="1" required>

        <label>Loan Date</label>
        <input type="date" id="editLoanDate"
            value="${loan.loanDate}" required>

        <button type="submit">Save Changes</button>

    </form>

    <div id="saveLoanResult"></div>
`;


    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}


// =====================================
// SAVE UPDATED LOAN
// =====================================

async function saveUpdatedLoan(event) {

    event.preventDefault();

    const loanID = document.getElementById("editLoanID").value;
    const loanAmount = Number(document.getElementById("editLoanAmount").value);
    const interestRate = Number(document.getElementById("editLoanInterestRate").value);
    const repaymentPeriod = Number(document.getElementById("editLoanPeriod").value);
    const loanDate = document.getElementById("editLoanDate").value;

    const result = document.getElementById("saveLoanResult");

    if (
        loanAmount <= 0 ||
        interestRate < 0 ||
        interestRate > 100 ||
        repaymentPeriod <= 0 ||
        !loanDate
    ) {
        result.innerHTML = "<p>Please enter valid loan information.</p>";
        return;
    }

    result.innerHTML = "<p>Saving loan changes...</p>";

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/loans/update",
            {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain"
                },
                body: JSON.stringify({
                    loanID,
                    loanAmount,
                    interestRate,
                    repaymentPeriod,
                    loanDate
                })
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        result.innerHTML = `<p>${message}</p>`;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// UPDATE PAYMENT RECORDS
// =====================================

function updatePaymentRecords() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>UPDATE PAYMENT RECORDS</h2>

            <p>Enter the Payment ID of the record you want to update.</p>

            <input
                type="text"
                id="updatePaymentID"
                placeholder="Example: P001"
            >

            <button onclick="loadPaymentRecordForUpdate()">
                Search Payment
            </button>

            <div id="updatePaymentResult"></div>

            <button onclick="showUpdateRecords()">
                Back to Update Records
            </button>

        </div>
    `;
}

// =====================================
// SEARCH PAYMENT FOR UPDATE
// =====================================

async function loadPaymentRecordForUpdate() {

    const paymentID = document
        .getElementById("updatePaymentID")
        .value.trim();

    const result = document.getElementById("updatePaymentResult");

    if (!paymentID) {
        result.innerHTML = "<p>Please enter a Payment ID.</p>";
        return;
    }

    result.innerHTML = "<p>Searching payment...</p>";

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/payments"
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve payment records.");
        }

        const csv = await response.text();

        const lines = csv.trim().split("\n");

        const payment = lines.slice(1)
            .map(line => line.split(","))
            .find(fields => fields[0] === paymentID);

        if (!payment) {
            throw new Error("Payment not found.");
        }

        result.innerHTML = `
            <h3>Payment Found!</h3>

            <label>Payment ID</label>
            <input type="text" value="${payment[0]}" readonly>

            <label>Loan ID</label>
            <input type="text" value="${payment[1]}" readonly>

            <label>Payment Date</label>
            <input type="date" id="editPaymentDate" value="${payment[2]}" required>

            <label>Payment Amount</label>
            <input type="number" id="editPaymentAmount"
                value="${payment[3]}" min="0.01" step="0.01" required>

            <button onclick="saveUpdatedPayment('${payment[0]}')">
                Save Changes
            </button>

            <div id="savePaymentResult"></div>
        `;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// SAVE UPDATED PAYMENT
// =====================================

async function saveUpdatedPayment(paymentID) {

    const newAmount = Number(
        document.getElementById("editPaymentAmount").value
    );

    const newPaymentDate = document
        .getElementById("editPaymentDate")
        .value;

    const result = document.getElementById("savePaymentResult");

    if (newAmount <= 0 || !newPaymentDate) {
        result.innerHTML = "<p>Please enter valid payment information.</p>";
        return;
    }

    result.innerHTML = "<p>Saving payment changes...</p>";

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/payments/update",
            {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain"
                },
                body: JSON.stringify({
                    paymentID,
                    newAmount,
                    newPaymentDate
                })
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        result.innerHTML = `<p>${message}</p>`;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// HANDLE MISSING FILES
// =====================================

function showMissingFiles() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>HANDLE MISSING FILES</h2>

            <p>
                Check the availability of SintaLend CSV files
                and create replacements for missing files.
            </p>

            <button onclick="checkAndHandleMissingFiles()">
                Check and Handle Missing Files
            </button>

            <div id="missingFilesResult"></div>

            <button onclick="openModule('files')">
                Back to File Management
            </button>

        </div>
    `;
}

// =====================================
// CHECK AND HANDLE MISSING FILES
// =====================================

async function checkAndHandleMissingFiles() {

    const result = document.getElementById("missingFilesResult");

    result.innerHTML = "<p>Checking CSV files...</p>";

    try {

        const response = await fetch(
            "https://sintalend-backend.onrender.com/files/handle-missing",
            {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        result.innerHTML = `
            <h3>File Management Result</h3>
            <p>${message.replace(/\n/g, "<br>")}</p>
        `;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// CHECK BORROWER ELIGIBILITY
// =====================================

function showCheckEligibility() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>CHECK BORROWER ELIGIBILITY</h2>

            <p>Enter the borrower's weekly income to check eligibility.</p>

            <form onsubmit="checkBorrowerEligibility(event)">

                <label>Weekly Income (₱)</label>

                <input
                    type="number"
                    id="eligibilityIncome"
                    min="0"
                    step="0.01"
                    placeholder="Enter weekly income"
                    required
                >

                <button type="submit">
                    Check Eligibility
                </button>

            </form>

            <div id="eligibilityResult"></div>

            <button onclick="openModule('borrower')">
                Back to Borrower Management
            </button>

        </div>
    `;
}

// =====================================
// PROCESS BORROWER ELIGIBILITY
// =====================================

async function checkBorrowerEligibility(event) {

    event.preventDefault();

    const income = Number(
        document.getElementById("eligibilityIncome").value
    );

    const result = document.getElementById("eligibilityResult");

    if (income < 0 || !Number.isFinite(income)) {
        result.innerHTML = "<p>Please enter a valid weekly income.</p>";
        return;
    }

    result.innerHTML = "<p>Checking eligibility...</p>";

    try {

        const response = await fetch(
            `https://sintalend-backend.onrender.com/eligibility?income=${encodeURIComponent(income)}`
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        result.innerHTML = `
            <h3>ELIGIBILITY RESULT</h3>
            <p>Weekly Income: ₱${income.toFixed(2)}</p>
            <h3>${message}</h3>
        `;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}

// =====================================
// BORROWER LOAN HISTORY
// =====================================

function showBorrowerLoanHistory() {

    submenuOptions.innerHTML = `
        <div class="module-content">

            <h2>BORROWER LOAN HISTORY</h2>

            <p>Enter the Borrower ID to view all associated loans.</p>

            <input
                type="text"
                id="historyBorrowerID"
                placeholder="Example: B001"
            >

            <button onclick="loadBorrowerLoanHistory()">
                Search Loan History
            </button>

            <div id="borrowerLoanHistoryResult"></div>

            <button onclick="openModule('borrower')">
                Back to Borrower Management
            </button>

        </div>
    `;
}


 // =====================================
 // SEARCH BORROWER LOAN HISTORY
 // =====================================

async function loadBorrowerLoanHistory() {

    const borrowerID = document
        .getElementById("historyBorrowerID")
        .value.trim();

    const result = document.getElementById("borrowerLoanHistoryResult");

    if (!borrowerID) {
        result.innerHTML = "<p>Please enter a Borrower ID.</p>";
        return;
    }

    result.innerHTML = "<p>Loading loan history...</p>";

    try {

        const [loanResponse, paymentResponse] = await Promise.all([
            fetch("https://sintalend-backend.onrender.com/loans"),
            fetch("https://sintalend-backend.onrender.com/payments")
        ]);

        if (!loanResponse.ok || !paymentResponse.ok) {
            throw new Error("Unable to retrieve loan history.");
        }

        const loans = await loanResponse.json();
        const paymentCSV = await paymentResponse.text();

        const borrowerLoans = loans.filter(
            loan => loan.borrowerID === borrowerID
        );

        if (borrowerLoans.length === 0) {
            result.innerHTML = `
                <h3>No Loan History Found</h3>
                <p>No loans are associated with Borrower ID: ${borrowerID}</p>
            `;
            return;
        }

        const paymentLines = paymentCSV.trim().split(/\r?\n/);

        const payments = paymentLines.slice(1).map(line => {
            const fields = line.split(",");

            return {
                paymentID: fields[0],
                loanID: fields[1],
                paymentDate: fields[2],
                amount: Number(fields[3])
            };
        });

        let historyHTML = `
            <h3>LOAN HISTORY FOR ${borrowerID}</h3>
            <p>Total Loan Records: ${borrowerLoans.length}</p>
        `;

        borrowerLoans.forEach(loan => {

            const loanPayments = payments.filter(
                payment => payment.loanID === loan.loanID
            );

            const totalPaid = loanPayments.reduce(
                (sum, payment) => sum + payment.amount,
                0
            );

            historyHTML += `
                <div class="history-card">

                    <h3>${loan.loanID}</h3>

                    <p><strong>Loan Date:</strong> ${loan.loanDate}</p>

                    <p><strong>Loan Amount:</strong>
                        ₱${Number(loan.loanAmount).toFixed(2)}
                    </p>

                    <p><strong>Interest Rate:</strong>
                        ${loan.interestRate}%
                    </p>

                    <p><strong>Total Payable:</strong>
                        ₱${Number(loan.totalPayable).toFixed(2)}
                    </p>

                    <p><strong>Weekly Payment:</strong>
                        ₱${Number(loan.weeklyPayment).toFixed(2)}
                    </p>

                    <p><strong>Total Paid:</strong>
                        ₱${totalPaid.toFixed(2)}
                    </p>

                    <p><strong>Remaining Balance:</strong>
                        ₱${Number(loan.balance).toFixed(2)}
                    </p>

                    <p><strong>Status:</strong>
                        ${loan.status}
                    </p>

                    <h4>Payment History</h4>

                    ${
                        loanPayments.length > 0
                        ? loanPayments.map(payment => `
                            <p>
                                ${payment.paymentID} |
                                ${payment.paymentDate} |
                                ₱${payment.amount.toFixed(2)}
                            </p>
                        `).join("")
                        : "<p>No payments recorded.</p>"
                    }

                </div>
                <hr>
            `;
        });

        result.innerHTML = historyHTML;

    } catch (error) {

        result.innerHTML = `<p>Error: ${error.message}</p>`;

    }
}
