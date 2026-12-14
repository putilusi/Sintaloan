
#ifndef LOAN_H
#define LOAN_H

#include <string>

// Register Loan
std::string registerLoan(
    std::string borrowerID,
    double loanAmount,
    double interestRate,
    int repaymentPeriod,
    std::string loanDate
);

// View All Loans
void viewAllLoans();

// Search Loan
void searchLoan();

// View Loan Summary
void viewLoanSummary();

bool updateLoanByID(
    const std::string& loanID,
    double loanAmount,
    double interestRate,
    int repaymentPeriod,
    const std::string& loanDate
);  

#endif
