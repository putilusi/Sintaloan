
#include "borrower.h"
#include <fstream>
#include <sstream>
#include <vector>
#include <iomanip>
#include <algorithm>

// CHECK BORROWER ELIGIBILITY
std::string checkEligibility(double weeklyIncome)
{
    if (weeklyIncome >= 3000)
    {
        return "Eligible";
    }
    else
    {
        return "Not Eligible";
    }
}

// READ CSV ROW
std::vector<std::string> parseCSVLine(const std::string& line)
{
    std::vector<std::string> fields;
    std::string field;
    bool insideQuotes = false;

    for (size_t i = 0; i < line.length(); i++)
    {
        char c = line[i];

        if (c == '"')
        {
            if (insideQuotes && i + 1 < line.length() &&
                line[i + 1] == '"')
            {
                field += '"';
                i++;
            }
            else
            {
                insideQuotes = !insideQuotes;
            }
        }
        else if (c == ',' && !insideQuotes)
        {
            fields.push_back(field);
            field.clear();
        }
        else
        {
            field += c;
        }
    }

    fields.push_back(field);

    return fields;
}

// WRITE CSV FIELD
std::string formatCSVField(const std::string& value)
{
    std::string formatted = "\"";

    for (char c : value)
    {
        if (c == '"')
        {
            formatted += "\"\"";
        }
        else
        {
            formatted += c;
        }
    }

    formatted += "\"";

    return formatted;
}

// SAVE BORROWER TO CSV AND GENERATE ID
std::string saveBorrower(
    std::string name,
    std::string contact,
    std::string address,
    double weeklyIncome,
    std::string eligibility)
{
    std::vector<std::vector<std::string>> records;

    std::ifstream inputFile("borrowers.csv");

    std::string line;
    bool oldFormat = false;

    if (inputFile.is_open())
    {
        if (std::getline(inputFile, line))
        {
            oldFormat = line.find("Borrower ID") != 0;
        }

        while (std::getline(inputFile, line))
        {
            if (line.empty())
                continue;

            std::vector<std::string> fields = parseCSVLine(line);

            if (oldFormat && fields.size() >= 5)
            {
                records.push_back({
                    "",
                    fields[0],
                    fields[1],
                    fields[2],
                    fields[3],
                    fields[4]
                });
            }
            else if (fields.size() >= 6)
            {
                records.push_back(fields);
            }
        }

        inputFile.close();
    }

    // FIND THE HIGHEST EXISTING BORROWER ID
    int highestID = 0;

    for (const auto& record : records)
    {
        if (record[0].length() > 1 &&
            record[0][0] == 'B')
        {
            try
            {
                int number = std::stoi(record[0].substr(1));
                highestID = std::max(highestID, number);
            }
            catch (...)
            {
                // Ignore invalid IDs
            }
        }
    }

    // ASSIGN IDs TO OLD RECORDS WITHOUT IDs
    for (auto& record : records)
    {
        if (record[0].empty())
        {
            highestID++;

            std::ostringstream id;
            id << "B" << std::setw(3)
               << std::setfill('0') << highestID;

            record[0] = id.str();
        }
    }

    // GENERATE NEW BORROWER ID
    highestID++;

    std::ostringstream newID;
    newID << "B" << std::setw(3)
          << std::setfill('0') << highestID;

    std::string borrowerID = newID.str();

    // ADD NEW BORROWER
    records.push_back({
        borrowerID,
        name,
        contact,
        address,
        std::to_string(weeklyIncome),
        eligibility
    });

    // REWRITE CSV FILE
    std::ofstream file("borrowers.csv", std::ios::trunc);

    if (!file.is_open())
    {
        return "";
    }

    file << "Borrower ID,Full Name,Contact,Address,Weekly Income,Eligibility\n";

    for (const auto& record : records)
    {
        for (size_t i = 0; i < record.size(); i++)
        {
            if (i > 0)
                file << ",";

            file << formatCSVField(record[i]);
        }

        file << "\n";
    }

    file.close();

    return borrowerID;
}

// FIND BORROWER USING BORROWER ID
bool findBorrowerByID(
    const std::string& borrowerID,
    std::vector<std::string>& borrowerData)
{
    std::ifstream file("borrowers.csv");

    if (!file.is_open())
    {
        return false;
    }

    std::string line;

    // Skip CSV header
    std::getline(file, line);

    while (std::getline(file, line))
    {
        if (line.empty())
            continue;

        std::vector<std::string> fields =
            parseCSVLine(line);

        if (fields.size() >= 6 &&
            fields[0] == borrowerID)
        {
            borrowerData = fields;

            file.close();
            return true;
        }
    }

    file.close();
    return false;
}


// UPDATE BORROWER INFORMATION
bool updateBorrowerByID(
    const std::string& borrowerID,
    const std::string& field,
    const std::string& newValue)
{
    std::vector<std::vector<std::string>> records;

    std::ifstream inputFile("borrowers.csv");

    if (!inputFile.is_open())
    {
        return false;
    }

    std::string line;

    // Read CSV header
    if (!std::getline(inputFile, line))
    {
        inputFile.close();
        return false;
    }

    // Read all borrower records
    while (std::getline(inputFile, line))
    {
        if (line.empty())
            continue;

        std::vector<std::string> fields =
            parseCSVLine(line);

        if (fields.size() >= 6)
        {
            records.push_back(fields);
        }
    }

    inputFile.close();

    bool found = false;

    // Find borrower using ID
    for (auto& record : records)
    {
        if (record[0] == borrowerID)
        {
            found = true;

            if (field == "fullName")
            {
                if (newValue.empty())
                    return false;

                record[1] = newValue;
            }
            else if (field == "contact")
            {
                if (newValue.empty())
                    return false;

                record[2] = newValue;
            }
            else if (field == "address")
            {
                if (newValue.empty())
                    return false;

                record[3] = newValue;
            }
            else if (field == "weeklyIncome")
            {
                try
                {
                    size_t position;
                    double income = std::stod(newValue, &position);

                    if (position != newValue.length() || income <= 0)
                        return false;

                    record[4] = std::to_string(income);
                    record[5] = checkEligibility(income);
                }
                catch (...)
                {
                    return false;
                }
            }
            else
            {
                return false;
            }

            break;
        }
    }

    if (!found)
    {
        return false;
    }

    // Save updated records
    std::ofstream outputFile("borrowers.csv", std::ios::trunc);

    if (!outputFile.is_open())
    {
        return false;
    }

    outputFile << "Borrower ID,Full Name,Contact,Address,Weekly Income,Eligibility\n";

    for (const auto& record : records)
    {
        for (size_t i = 0; i < record.size(); i++)
        {
            if (i > 0)
                outputFile << ",";

            outputFile << formatCSVField(record[i]);
        }

        outputFile << "\n";
    }

    outputFile.close();

    return true;
}
