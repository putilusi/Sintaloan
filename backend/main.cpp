// MAIN SERVER
#define ASIO_STANDALONE
#include "libraries/crow/crow_all.h"
#include <iostream>
#include <string>
#include <fstream>
#include <sstream>
#include <vector>
#include <filesystem>
#include <cstdlib>

#include "../cpp/borrower.h"
#include "../cpp/loan.h"
#include "../cpp/payment.h"
#include "../cpp/monitoring.h"
#include "../cpp/file.h"

int main()
{
    crow::SimpleApp app;

    // Homepage
    CROW_ROUTE(app, "/")([]()
    {
        return "Welcome to SintaLend!";
    });

    // Backend Status
    CROW_ROUTE(app, "/status")([]()
    {
        crow::response response("SintaLend Backend is running!");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    });

    // Borrower Eligibility
    CROW_ROUTE(app, "/eligibility")
    ([](const crow::request& req)
    {
        auto income = req.url_params.get("income");

        if (income == nullptr)
        {
            return crow::response(400, "Missing weekly income");
        }

        double weeklyIncome = std::stod(income);
        std::string result = checkEligibility(weeklyIncome);

        crow::response response(result);
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    });

    // Allow browser requests to register borrowers
    CROW_ROUTE(app, "/borrowers")
    .methods(crow::HTTPMethod::OPTIONS)
    ([]()
    {
        crow::response response(204);

        response.add_header("Access-Control-Allow-Origin", "*");
        response.add_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
        response.add_header("Access-Control-Allow-Headers", "Content-Type");

        return response;
    });

// VIEW A SPECIFIC BORROWER USING BORROWER ID
CROW_ROUTE(app, "/borrowers/<string>")
([](const std::string& borrowerID)
{
    std::vector<std::string> borrowerData;

    bool found = findBorrowerByID(borrowerID, borrowerData);

    if (!found)
    {
        crow::response response(404, "Borrower not found.");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    crow::json::wvalue result;

    result["borrowerID"] = borrowerData[0];
    result["fullName"] = borrowerData[1];
    result["contact"] = borrowerData[2];
    result["address"] = borrowerData[3];
    result["weeklyIncome"] = borrowerData[4];
    result["eligibility"] = borrowerData[5];

    crow::response response(result);
    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});

    // Borrower Registration
    CROW_ROUTE(app, "/borrowers")
    .methods(crow::HTTPMethod::POST)
    ([](const crow::request& req)
    {
        // Read the JSON data sent by JavaScript
        auto data = crow::json::load(req.body);

        if (!data)
        {
            crow::response response(400, "Invalid JSON data");
            response.add_header("Access-Control-Allow-Origin", "*");
            return response;
        }

        // Check required fields
        if (!data.has("name") ||
            !data.has("contact") ||
            !data.has("address") ||
            !data.has("weeklyIncome"))
        {
            crow::response response(400, "Missing borrower information");
            response.add_header("Access-Control-Allow-Origin", "*");
            return response;
        }

        // Get borrower information
        std::string name = data["name"].s();
        std::string contact = data["contact"].s();
        std::string address = data["address"].s();
        double weeklyIncome = data["weeklyIncome"].d();

        // Validate information
        if (name.empty() || contact.empty() || address.empty())
        {
            crow::response response(400, "Please complete all required fields");
            response.add_header("Access-Control-Allow-Origin", "*");
            return response;
        }

        if (weeklyIncome <= 0)
        {
            crow::response response(400, "Weekly income must be greater than zero");
            response.add_header("Access-Control-Allow-Origin", "*");
            return response;
        }

        // Check borrower eligibility
        std::string eligibility = checkEligibility(weeklyIncome);

        // Save borrower and generate Borrower ID
        std::string borrowerID = saveBorrower(
            name,
            contact,
            address,
            weeklyIncome,
            eligibility
        );

        // Check if saving was successful
        if (borrowerID.empty())
        {
            crow::response errorResponse(500, "Failed to save borrower record");
            errorResponse.add_header("Access-Control-Allow-Origin", "*");
            return errorResponse;
        }

        // Send successful response with Borrower ID
        crow::response successResponse(
            200,
            "Borrower registered successfully! Borrower ID: "
            + borrowerID + " | Eligibility: " + eligibility
        );

        successResponse.add_header("Access-Control-Allow-Origin", "*");

        return successResponse;

    }); // IMPORTANT: CLOSE POST ROUTE HERE

    
    // VIEW ALL REGISTERED BORROWERS
    CROW_ROUTE(app, "/borrowers")
    .methods(crow::HTTPMethod::GET)
    ([]()
    {
        std::ifstream file("borrowers.csv");

        if (!file.is_open())
        {
            crow::response response(404, "Borrower file not found");
            response.add_header("Access-Control-Allow-Origin", "*");
            return response;
        }

        std::stringstream contents;
        contents << file.rdbuf();

        file.close();

        crow::response response(200, contents.str());
        response.add_header("Access-Control-Allow-Origin", "*");
        response.add_header("Content-Type", "text/csv");

        return response;
    });

    
// VIEW ALL LOANS
CROW_ROUTE(app, "/loans")
.methods(crow::HTTPMethod::GET)
([]()
{
    std::ifstream file("loans.csv");
    std::string line;

    crow::json::wvalue::list loans;

    if (!file.is_open())
    {
        crow::response response(500, "Unable to open Loan File.");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    getline(file, line); // Skip CSV header

    while (getline(file, line))
    {
        std::stringstream ss(line);

        std::string loanID, borrowerID;
        std::string loanAmount, interestRate;
        std::string repaymentPeriod, loanDate;
        std::string interest, totalPayable;
        std::string weeklyPayment, balance, status;
        getline(ss, loanID, ',');
        getline(ss, borrowerID, ',');
        getline(ss, loanAmount, ',');
        getline(ss, interestRate, ',');
        getline(ss, repaymentPeriod, ',');
        getline(ss, loanDate, ',');
        getline(ss, interest, ',');
        getline(ss, totalPayable, ',');
        getline(ss, weeklyPayment, ',');
        getline(ss, balance, ',');
        getline(ss, status, ',');

        if (loanID.empty())
            continue;

        crow::json::wvalue loan;

        loan["loanID"] = loanID;
        loan["borrowerID"] = borrowerID;
        loan["loanAmount"] = std::stod(loanAmount);
        loan["interestRate"] = std::stod(interestRate);
        loan["repaymentPeriod"] = std::stoi(repaymentPeriod);
        loan["loanDate"] = loanDate;
        loan["interest"] = std::stod(interest);
        loan["totalPayable"] = std::stod(totalPayable);
        loan["weeklyPayment"] = std::stod(weeklyPayment);
        loan["balance"] = std::stod(balance);
        loan["status"] = status;

        loans.push_back(std::move(loan));
    }

    crow::json::wvalue result;
result = std::move(loans);

crow::response response(result);
    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});


// =====================================
// UPDATE LOAN INFORMATION
// =====================================

CROW_ROUTE(app, "/loans/update")
.methods(crow::HTTPMethod::POST)
([](const crow::request& req)
{
    auto data = crow::json::load(req.body);

    if (!data)
    {
        crow::response response(400, "Invalid JSON data");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    if (!data.has("loanID") ||
        !data.has("loanAmount") ||
        !data.has("interestRate") ||
        !data.has("repaymentPeriod") ||
        !data.has("loanDate"))
    {
        crow::response response(400, "Missing loan update information");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    std::string loanID = data["loanID"].s();
    double loanAmount = data["loanAmount"].d();
    double interestRate = data["interestRate"].d();
    int repaymentPeriod = data["repaymentPeriod"].i();
    std::string loanDate = data["loanDate"].s();

    bool updated = updateLoanByID(
        loanID,
        loanAmount,
        interestRate,
        repaymentPeriod,
        loanDate
    );

    if (!updated)
    {
        crow::response response(
            400,
            "Unable to update loan. Check the ID and information."
        );

        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    crow::response response(
        200,
        "Loan information updated successfully!"
    );

    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});


// RECORD PAYMENT
CROW_ROUTE(app, "/payments")
.methods(crow::HTTPMethod::POST)
([](const crow::request& req)
{
    auto data = crow::json::load(req.body);

    if (!data)
    {
        crow::response response(400, "Invalid JSON data");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    if (!data.has("loanID") ||
        !data.has("amount") ||
        !data.has("paymentDate"))
    {
        crow::response response(400, "Missing payment information");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    std::string loanID = data["loanID"].s();
    double amount = data["amount"].d();
    std::string paymentDate = data["paymentDate"].s();

    std::string result = recordPayment(
        loanID,
        amount,
        paymentDate
    );

    bool successful =
        result.find("Payment recorded successfully") == 0;

    crow::response response(
        successful ? 200 : 400,
        result
    );

    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});

// VIEW PAYMENT HISTORY
CROW_ROUTE(app, "/payments")
.methods(crow::HTTPMethod::GET)
([]()
{
    std::ifstream file("payments.csv");

    if (!file.is_open())
    {
        crow::response response(500, "Unable to open payments.csv");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    std::string line;
    std::string result;

    while (getline(file, line))
    {
        result += line + "\n";
    }

    file.close();

    crow::response response(200, result);
    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});

// =====================================
// VIEW FILE STATUS
// =====================================

CROW_ROUTE(app, "/files/status")
([]()
{
    crow::json::wvalue result;

    std::vector<std::string> files = {
        "borrowers.csv",
        "loans.csv",
        "payments.csv"
    };

    for (const auto& filename : files)
    {
        std::ifstream file(filename);

        result[filename] =
            file.is_open() ? "Available" : "Missing";

        file.close();
    }

    crow::response response(200, result);
    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});


// =====================================
// HANDLE MISSING CSV FILES
// =====================================

CROW_ROUTE(app, "/files/handle-missing")
.methods(crow::HTTPMethod::POST)
([]()
{
    try
    {
        std::vector<std::pair<std::string, std::string>> files = {
            {
                "borrowers.csv",
                "Borrower ID,Full Name,Contact,Address,Weekly Income,Eligibility\n"
            },
            {
                "loans.csv",
                "LoanID,BorrowerID,LoanAmount,InterestRate,RepaymentPeriod,LoanDate,Interest,TotalPayable,WeeklyPayment,Balance,Status\n"
            },
            {
                "payments.csv",
                "PaymentID,LoanID,PaymentDate,Amount\n"
            }
        };

        std::vector<std::string> createdFiles;

        for (const auto& fileInfo : files)
        {
            const std::string& filename = fileInfo.first;
            const std::string& header = fileInfo.second;

            if (!std::filesystem::exists(filename))
            {
                std::ofstream newFile(filename);

                if (!newFile.is_open())
                {
                    return crow::response(
                        500,
                        "Unable to create " + filename
                    );
                }

                newFile << header;
                newFile.close();

                createdFiles.push_back(filename);
            }
        }

        crow::response response;

        if (createdFiles.empty())
        {
            response = crow::response(
                200,
                "All CSV files are already available. No files needed to be created."
            );
        }
        else
        {
            std::string message = "Missing CSV files created successfully:\n";

            for (const auto& filename : createdFiles)
            {
                message += filename + "\n";
            }

            response = crow::response(200, message);
        }

        response.add_header("Access-Control-Allow-Origin", "*");

        return response;
    }
    catch (const std::exception& e)
    {
        crow::response response(500, e.what());
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }
});


// =====================================
// SAVE RECORDS - CREATE BACKUPS
// =====================================

CROW_ROUTE(app, "/files/backup")
.methods(crow::HTTPMethod::POST)
([]()
{
    try
    {
        std::filesystem::create_directory("backups");

        std::vector<std::string> files = {
            "borrowers.csv",
            "loans.csv",
            "payments.csv"
        };

        for (const auto& filename : files)
        {
            if (!std::filesystem::exists(filename))
            {
                return crow::response(404,
                    "Missing file: " + filename);
            }

           std::string backupPath = "backups/" + filename;

        // Remove the old backup if it exists
        if (std::filesystem::exists(backupPath))
        {
            std::filesystem::remove(backupPath);
        }

        // Copy the latest CSV file
        std::filesystem::copy_file(filename, backupPath);
        }

        crow::response response(
            200,
            "All CSV records backed up successfully!"
        );

        response.add_header("Access-Control-Allow-Origin", "*");

        return response;
    }
    catch (const std::exception& e)
    {
        crow::response response(500, e.what());
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }
});

// =====================================
// UPDATE PAYMENT INFORMATION
// =====================================

CROW_ROUTE(app, "/payments/update")
.methods(crow::HTTPMethod::POST)
([](const crow::request& req)
{
    auto data = crow::json::load(req.body);

    if (!data)
    {
        crow::response response(400, "Invalid JSON data");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    if (!data.has("paymentID") ||
        !data.has("newAmount") ||
        !data.has("newPaymentDate"))
    {
        crow::response response(400, "Missing payment update information");
        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    std::string paymentID = data["paymentID"].s();
    double newAmount = data["newAmount"].d();
    std::string newPaymentDate = data["newPaymentDate"].s();

    bool updated = updatePaymentByID(
        paymentID,
        newAmount,
        newPaymentDate
    );

    if (!updated)
    {
        crow::response response(
            400,
            "Unable to update payment. Check the Payment ID and information."
        );

        response.add_header("Access-Control-Allow-Origin", "*");
        return response;
    }

    crow::response response(
        200,
        "Payment information updated successfully!"
    );

    response.add_header("Access-Control-Allow-Origin", "*");

    return response;
});

// TEMPORARY CSV RESET ROUTE
CROW_ROUTE(app, "/admin/reset-csv")
.methods(crow::HTTPMethod::POST)
([](const crow::request& req)
{
    const char* key = std::getenv("SINTALEND_RESET_KEY");

    if (key == nullptr || req.get_header_value("X-Reset-Key") != key)
        return crow::response(403, "Unauthorized");

    std::vector<std::pair<std::string, std::string>> files = {
        {"borrowers.csv", "Borrower ID,Full Name,Contact,Address,Weekly Income,Eligibility\n"},
        {"loans.csv", "LoanID,BorrowerID,LoanAmount,InterestRate,RepaymentPeriod,LoanDate,Interest,TotalPayable,WeeklyPayment,Balance,Status\n"},
        {"payments.csv", "PaymentID,LoanID,PaymentDate,Amount\n"}
    };

    for (const auto& item : files)
    {
        std::ofstream file(item.first, std::ios::trunc);

        if (!file.is_open())
            return crow::response(500, "Failed to reset " + item.first);

        file << item.second;
    }

    return crow::response(200, "All CSV records cleared successfully!");
});

    // START SERVER
const char* portValue = std::getenv("PORT");

int port = portValue ? std::stoi(portValue) : 18080;

app.bindaddr("0.0.0.0")
   .port(port)
   .multithreaded()
   .run();

    return 0;
}


   