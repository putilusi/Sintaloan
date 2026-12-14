#ifndef PAYMENT_H
#define PAYMENT_H

#include <string>

std::string recordPayment(
    std::string loanID,
    double amount,
    std::string paymentDate
);

void viewPaymentHistory();
void checkLoanBalance();

bool updatePaymentByID(
    const std::string& paymentID,
    double newAmount,
    const std::string& newPaymentDate
);

#endif