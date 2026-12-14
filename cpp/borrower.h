
#ifndef BORROWER_H
#define BORROWER_H

#include <string>
#include <vector>

void registerBorrower();
void searchBorrower();
void viewBorrower();
void updateBorrower();

std::string checkEligibility(double weeklyIncome);

std::string saveBorrower(
    std::string name,
    std::string contact,
    std::string address,
    double weeklyIncome,
    std::string eligibility
);

bool findBorrowerByID(
    const std::string& borrowerID,
    std::vector<std::string>& borrowerData
);

bool updateBorrowerByID(
    const std::string& borrowerID,
    const std::string& field,
    const std::string& newValue
);

#endif
