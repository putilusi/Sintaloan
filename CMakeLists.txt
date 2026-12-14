cmake_minimum_required(VERSION 3.16)

project(SintaLend)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(sintalend
    backend/main.cpp
    cpp/borrower.cpp
    cpp/loan.cpp
    cpp/payment.cpp
    cpp/monitoring.cpp
    cpp/file.cpp
)

target_include_directories(sintalend PRIVATE
    backend
    backend/libraries/asio
)

if(WIN32)
    target_link_libraries(sintalend PRIVATE ws2_32 mswsock)
endif()