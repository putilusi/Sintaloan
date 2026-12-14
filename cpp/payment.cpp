#include "payment.h"

#include <iostream>
#include <fstream>
#include <sstream>
#include <iomanip>
#include <string>
#include <vector>

// Generate the next Payment ID
std::string generatePaymentID()
{
    std::ifstream file("payments.csv");

    std::string line;
    std::string paymentID;
    int highestNumber = 0;

    getline(file, line); // Skip header

    while (getline(file, line))
    {
        std::stringstream ss(line);
        getline(ss, paymentID, ',');

        if (paymentID.length() > 1 && paymentID[0] == 'P')
        {
            int number = std::stoi(paymentID.substr(1));

            if (number > highestNumber)
                highestNumber = number;
        }
    }

    file.close();

    std::ostringstream newID;
    newID << "P" << std::setw(3)
          << std::setfill('0') << highestNumber + 1;

    return newID.str();
}


// Record Payment
std::string recordPayment(
    std::string loanID,
    double amount,
    std::string paymentDate
)
{
    if (loanID.empty())
        return "Loan ID is required.";

    if (amount <= 0)
        return "Payment amount must be greater than zero.";

    if (paymentDate.empty())
        return "Payment date is required.";

    // Read loans.csv
    std::ifstream loanFile("loans.csv");

    if (!loanFile.is_open())
        return "Error: Unable to open loans.csv.";

    std::string line;
    std::vector<std::vector<std::string>> loans;
    bool loanFound = false;
    int loanIndex = -1;

    getline(loanFile, line); // Read header

    std::vector<std::string> headers;
    std::stringstream headerStream(line);
    std::string field;

    while (getline(headerStream, field, ','))
        headers.push_back(field);

    if (headers.size() != 11)
    {
        loanFile.close();
        return "Error: Invalid loan CSV structure.";
    }

    while (getline(loanFile, line))
    {
        std::stringstream ss(line);
        std::vector<std::string> fields;

        while (getline(ss, field, ','))
            fields.push_back(field);

        if (fields.size() != 11)
        {
            loanFile.close();
            return "Error: Invalid loan record.";
        }

        if (fields[0] == loanID)
        {
            loanFound = true;
            loanIndex = static_cast<int>(loans.size());
        }

        loans.push_back(fields);
    }

    loanFile.close();

    if (!loanFound)
        return "Loan ID not found.";

    // Get current balance
    double balance = std::stod(loans[loanIndex][9]);

    if (amount > balance)
        return "Payment exceeds the remaining balance.";

    // Calculate new balance
    double newBalance = balance - amount;

    if (newBalance < 0.01)
        newBalance = 0;

    std::ostringstream balanceText;
    balanceText << std::fixed << std::setprecision(2)
                << newBalance;

    loans[loanIndex][9] = balanceText.str();

    // Update loan status
    if (newBalance == 0)
        loans[loanIndex][10] = "Fully Paid";
    else if (newBalance < std::stod(loans[loanIndex][7]))
        loans[loanIndex][10] = "Partially Paid";
    else
        loans[loanIndex][10] = "Unpaid";

    // Prepare payment record
    std::string paymentID = generatePaymentID();

    std::ofstream paymentFile("payments.csv", std::ios::app);

    if (!paymentFile.is_open())
        return "Error: Unable to open payments.csv.";

    paymentFile << paymentID << ","
                << loanID << ","
                << paymentDate << ","
                << std::fixed << std::setprecision(2)
                << amount << "\n";

    paymentFile.close();

    if (!paymentFile)
        return "Error: Unable to save payment record.";

    // Rewrite loans.csv with updated balance and status
    std::ofstream updatedLoanFile("loans.csv");

    if (!updatedLoanFile.is_open())
        return "Error: Unable to update loans.csv.";

    for (const auto& header : headers)
        updatedLoanFile << header
                        << (header == headers.back() ? "\n" : ",");

    for (const auto& loan : loans)
    {
        for (size_t i = 0; i < loan.size(); i++)
        {
            updatedLoanFile << loan[i];

            if (i < loan.size() - 1)
                updatedLoanFile << ",";
            else
                updatedLoanFile << "\n";
        }
    }

    updatedLoanFile.close();

    if (!updatedLoanFile)
        return "Error: Failed to update loan balance.";

    return "Payment recorded successfully! Payment ID: "
           + paymentID
           + " | Remaining Balance: ₱"
           + balanceText.str()
           + " | Status: "
           + loans[loanIndex][10];
}


// =====================================
// UPDATE PAYMENT RECORD
// =====================================

bool updatePaymentByID(
    const std::string& paymentID,
    double newAmount,
    const std::string& newPaymentDate
)
{
    if (paymentID.empty() ||
        newAmount <= 0 ||
        newPaymentDate.empty())
    {
        return false;
    }

    // Read payment records
    std::ifstream paymentInput("payments.csv");

    if (!paymentInput.is_open())
        return false;

    std::string line;
    std::vector<std::vector<std::string>> payments;

    if (!std::getline(paymentInput, line))
    {
        paymentInput.close();
        return false;
    }

    std::string paymentHeader = line;
    bool paymentFound = false;
    int paymentIndex = -1;

    while (std::getline(paymentInput, line))
    {
        if (line.empty())
            continue;

        std::stringstream ss(line);
        std::string field;
        std::vector<std::string> fields;

        while (std::getline(ss, field, ','))
            fields.push_back(field);

        if (fields.size() != 4)
        {
            paymentInput.close();
            return false;
        }

        if (fields[0] == paymentID)
        {
            paymentFound = true;
            paymentIndex = static_cast<int>(payments.size());
        }

        payments.push_back(fields);
    }

    paymentInput.close();

    if (!paymentFound)
        return false;

    // Get original payment information
    std::string loanID = payments[paymentIndex][1];

    double oldAmount;

    try
    {
        oldAmount = std::stod(payments[paymentIndex][3]);
    }
    catch (...)
    {
        return false;
    }

    // Read loan records
    std::ifstream loanInput("loans.csv");

    if (!loanInput.is_open())
        return false;

    std::vector<std::vector<std::string>> loans;

    if (!std::getline(loanInput, line))
    {
        loanInput.close();
        return false;
    }

    std::string loanHeader = line;
    bool loanFound = false;
    int loanIndex = -1;

    while (std::getline(loanInput, line))
    {
        if (line.empty())
            continue;

        std::stringstream ss(line);
        std::string field;
        std::vector<std::string> fields;

        while (std::getline(ss, field, ','))
            fields.push_back(field);

        if (fields.size() != 11)
        {
            loanInput.close();
            return false;
        }

        if (fields[0] == loanID)
        {
            loanFound = true;
            loanIndex = static_cast<int>(loans.size());
        }

        loans.push_back(fields);
    }

    loanInput.close();

    if (!loanFound)
        return false;

    // Recalculate loan balance
    try
    {
        double currentBalance = std::stod(loans[loanIndex][9]);
        double totalPayable = std::stod(loans[loanIndex][7]);

        // Restore the original payment before applying the new amount
        double availableBalance = currentBalance + oldAmount;

        if (newAmount > availableBalance)
            return false;

        double newBalance = availableBalance - newAmount;

        if (newBalance < 0.01)
            newBalance = 0;

        // Update loan balance
        std::ostringstream balanceText;
        balanceText << std::fixed << std::setprecision(2)
                    << newBalance;

        loans[loanIndex][9] = balanceText.str();

        // Update loan status
        if (newBalance == 0)
            loans[loanIndex][10] = "Fully Paid";
        else if (newBalance < totalPayable)
            loans[loanIndex][10] = "Partially Paid";
        else
            loans[loanIndex][10] = "Unpaid";

    }
    catch (...)
    {
        return false;
    }

    // Update payment information
    std::ostringstream amountText;
    amountText << std::fixed << std::setprecision(2)
               << newAmount;

    payments[paymentIndex][2] = newPaymentDate;
    payments[paymentIndex][3] = amountText.str();

    // Save updated payment records
    std::ofstream paymentOutput("payments.csv", std::ios::trunc);

    if (!paymentOutput.is_open())
        return false;

    paymentOutput << paymentHeader << "\n";

    for (const auto& payment : payments)
    {
        for (size_t i = 0; i < payment.size(); i++)
        {
            if (i > 0)
                paymentOutput << ",";

            paymentOutput << payment[i];
        }

        paymentOutput << "\n";
    }

    paymentOutput.close();

    if (!paymentOutput)
        return false;

    // Save updated loan records
    std::ofstream loanOutput("loans.csv", std::ios::trunc);

    if (!loanOutput.is_open())
        return false;

    loanOutput << loanHeader << "\n";

    for (const auto& loan : loans)
    {
        for (size_t i = 0; i < loan.size(); i++)
        {
            if (i > 0)
                loanOutput << ",";

            loanOutput << loan[i];
        }

        loanOutput << "\n";
    }

    loanOutput.close();

    if (!loanOutput)
        return false;

    return true;
}
