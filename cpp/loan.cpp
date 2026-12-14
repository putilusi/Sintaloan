#include "loan.h"

#include <iostream>
#include <fstream>
#include <iomanip>
#include <string>
#include <sstream>
#include <cctype>
#include <vector>
#include <cmath>
#include <algorithm>

// Check if Borrower ID exists

bool borrowerExists(std::string borrowerID)
{
    std::ifstream file("borrowers.csv");
    std::string line;

    if (!file.is_open())
        return false;

    getline(file, line); // Skip CSV header

    while (getline(file, line))
    {
        std::stringstream ss(line);
        std::string id;

        getline(ss, id, ',');

        // Remove quotation marks
        if (!id.empty() && id.front() == '"')
            id.erase(0, 1);

        if (!id.empty() && id.back() == '"')
            id.pop_back();

        if (id == borrowerID)
            return true;
    }

    return false;
}


// Generate unique Loan ID
std::string generateLoanID()
{
    std::ifstream file("loans.csv");
    std::string line;
    int highestID = 0;

    while (getline(file, line))
    {
        std::stringstream ss(line);
        std::string id;

        getline(ss, id, ',');

        if (id.length() > 1 && id[0] == 'L')
        {
            int number = 0;
            std::stringstream convert(id.substr(1));

            if (convert >> number)
            {
                if (number > highestID)
                    highestID = number;
            }
        }
    }

    std::stringstream newID;

    newID << "L"
          << std::setfill('0')
          << std::setw(3)
          << highestID + 1;

    return newID.str();
}

// Validate Loan Date (YYYY-MM-DD)
bool isValidDate(std::string date)
{
    if (date.length() != 10 ||
        date[4] != '-' ||
        date[7] != '-')
        return false;

    for (int i = 0; i < 10; i++)
    {
        if (i == 4 || i == 7)
            continue;

        if (!isdigit(static_cast<unsigned char>(date[i])))
            return false;
    }

    int year = stoi(date.substr(0, 4));
    int month = stoi(date.substr(5, 2));
    int day = stoi(date.substr(8, 2));

    if (year < 1 || month < 1 || month > 12)
        return false;

    int daysInMonth[] =
    {
        31, 28, 31, 30, 31, 30,
        31, 31, 30, 31, 30, 31
    };

    bool leapYear =
        (year % 400 == 0) ||
        (year % 4 == 0 && year % 100 != 0);

    if (leapYear)
        daysInMonth[1] = 29;

    if (day < 1 || day > daysInMonth[month - 1])
        return false;

    return true;
}

// Register Loan
std::string registerLoan(
    std::string borrowerID,
    double loanAmount,
    double interestRate,
    int repaymentPeriod,
    std::string loanDate)
{
    if (borrowerID.empty())
        return "Invalid Borrower ID.";

    if (!borrowerExists(borrowerID))
        return "Borrower ID does not exist.";

    if (loanAmount <= 0)
        return "Invalid Loan Amount.";

    if (interestRate < 0 || interestRate > 100)
        return "Invalid Interest Rate.";

    if (repaymentPeriod <= 0)
        return "Invalid Repayment Period.";

    if (!isValidDate(loanDate))
        return "Invalid Loan Date.";

    // Calculate loan details
    double interest = loanAmount * (interestRate / 100.0);
    double totalPayable = loanAmount + interest;
    double weeklyPayment = totalPayable / repaymentPeriod;

    // Generate Loan ID
    std::string loanID = generateLoanID();

    // Open CSV file
    std::ofstream file("loans.csv", std::ios::app);

    if (!file.is_open())
        return "Unable to open Loan File.";

    // Add CSV header if file is empty
    file.seekp(0, std::ios::end);

    if (file.tellp() == 0)
    {
        file << "LoanID,BorrowerID,LoanAmount,InterestRate,"
             << "RepaymentPeriod,LoanDate,Interest,"
             << "TotalPayable,WeeklyPayment,Balance\n";
    }

    // Save loan record
    file << loanID << ","
     << borrowerID << ","
     << std::fixed << std::setprecision(2)
     << loanAmount << ","
     << interestRate << ","
     << repaymentPeriod << ","
     << loanDate << ","
     << interest << ","
     << totalPayable << ","
     << weeklyPayment << ","
     << totalPayable << ","
     << "Unpaid\n";

    file.close();

    return "Loan Registered Successfully. Loan ID: " + loanID;
}


#include <cstdlib>

// Get Borrower's Name using Borrower ID
std::string getBorrowerName(std::string borrowerID)
{
    std::ifstream file("borrowers.csv");
    std::string line;

    if (!file.is_open())
        return "Unknown";

    getline(file, line); // Skip header

    while (getline(file, line))
    {
        std::stringstream ss(line);

        std::string id, name;

        getline(ss, id, ',');
        getline(ss, name, ',');

        // Remove quotation marks
        if (!id.empty() && id.front() == '"')
            id.erase(0, 1);

        if (!id.empty() && id.back() == '"')
            id.pop_back();

        if (!name.empty() && name.front() == '"')
            name.erase(0, 1);

        if (!name.empty() && name.back() == '"')
            name.pop_back();

        if (id == borrowerID)
            return name;
    }

    return "Unknown";
}


// VIEW ALL LOANS
void viewAllLoans()
{
    std::ifstream file("loans.csv");
    std::string line;

    if (!file.is_open())
    {
        std::cout << "Unable to open Loan File.\n";
        return;
    }

    std::cout << "\n===== LOAN RECORDS OVERVIEW =====\n";

    std::cout << std::left
              << std::setw(10) << "Loan ID"
              << std::setw(15) << "Borrower ID"
              << std::setw(25) << "Borrower Name"
              << std::setw(15) << "Loan Amount"
              << std::setw(15) << "Total Payable"
              << std::setw(15) << "Balance"
              << std::setw(20) << "Loan Status"
              << "\n";

    std::cout << std::string(115, '-') << "\n";

    bool hasRecords = false;

    getline(file, line); // Skip CSV header

    while (getline(file, line))
    {
        std::stringstream ss(line);

        std::string loanID, borrowerID;
        std::string loanAmount, interestRate;
        std::string repaymentPeriod, loanDate;
        std::string interest, totalPayable;
        std::string weeklyPayment, balance;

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

        if (loanID.empty())
            continue;

        double total = std::atof(totalPayable.c_str());
        double remainingBalance = std::atof(balance.c_str());

        std::string loanStatus;

        if (remainingBalance <= 0)
            loanStatus = "Fully Paid";
        else if (remainingBalance < total)
            loanStatus = "Partially Paid";
        else
            loanStatus = "Unpaid";

        std::string borrowerName = getBorrowerName(borrowerID);

        std::cout << std::left
                  << std::setw(10) << loanID
                  << std::setw(15) << borrowerID
                  << std::setw(25) << borrowerName
                  << std::setw(15) << std::fixed
                  << std::setprecision(2)
                  << std::atof(loanAmount.c_str())
                  << std::setw(15) << total
                  << std::setw(15) << remainingBalance
                  << std::setw(20) << loanStatus
                  << "\n";

        hasRecords = true;
    }

    if (!hasRecords)
        std::cout << "No Loan Records Found.\n";

    std::cout << std::string(115, '-') << "\n";

    file.close();
}


// =====================================
// UPDATE LOAN INFORMATION
// =====================================

bool updateLoanByID(
    const std::string& loanID,
    double loanAmount,
    double interestRate,
    int repaymentPeriod,
    const std::string& loanDate)
{
    if (loanID.empty() ||
        loanAmount <= 0 ||
        interestRate < 0 ||
        interestRate > 100 ||
        repaymentPeriod <= 0 ||
        !isValidDate(loanDate))
    {
        return false;
    }

    std::ifstream inputFile("loans.csv");

    if (!inputFile.is_open())
        return false;

    std::string line;
    std::vector<std::vector<std::string>> records;

    // Read CSV header
    if (!std::getline(inputFile, line))
    {
        inputFile.close();
        return false;
    }

    // Read loan records
    while (std::getline(inputFile, line))
    {
        if (line.empty())
            continue;

        std::stringstream ss(line);
        std::string value;
        std::vector<std::string> fields;

        while (std::getline(ss, value, ','))
            fields.push_back(value);

        if (fields.size() >= 11)
            records.push_back(fields);
    }

    inputFile.close();

    bool found = false;

    // Find and update loan
    for (auto& record : records)
    {
        if (record[0] == loanID)
        {
            found = true;

            try
            {
                double oldTotal = std::stod(record[7]);
                double oldBalance = std::stod(record[9]);

                // Preserve payments already recorded
                double totalPaid = oldTotal - oldBalance;

                // Calculate updated loan
                double interest =
                    loanAmount * (interestRate / 100.0);

                double totalPayable =
                    loanAmount + interest;

                // Do not allow a new total below payments made
                if (totalPaid < 0 || totalPaid > totalPayable)
                    return false;

                double weeklyPayment =
                    totalPayable / repaymentPeriod;

                double newBalance =
                    totalPayable - totalPaid;

                std::string status;

                if (newBalance <= 0)
                    status = "Fully Paid";
                else if (totalPaid > 0)
                    status = "Partially Paid";
                else
                    status = "Unpaid";

                record[2] = std::to_string(loanAmount);
                record[3] = std::to_string(interestRate);
                record[4] = std::to_string(repaymentPeriod);
                record[5] = loanDate;
                record[6] = std::to_string(interest);
                record[7] = std::to_string(totalPayable);
                record[8] = std::to_string(weeklyPayment);
                record[9] = std::to_string(newBalance);
                record[10] = status;
            }
            catch (...)
            {
                return false;
            }

            break;
        }
    }

    if (!found)
        return false;

    // Save updated records
    std::ofstream outputFile("loans.csv", std::ios::trunc);

    if (!outputFile.is_open())
        return false;

    outputFile
        << "LoanID,BorrowerID,LoanAmount,InterestRate,"
        << "RepaymentPeriod,LoanDate,Interest,"
        << "TotalPayable,WeeklyPayment,Balance,Status\n";

    for (const auto& record : records)
    {
        for (size_t i = 0; i < record.size(); i++)
        {
            if (i > 0)
                outputFile << ",";

            outputFile << record[i];
        }

        outputFile << "\n";
    }

    outputFile.close();

    return true;
}
