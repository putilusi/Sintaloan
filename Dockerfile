
FROM gcc:14-bookworm

# Install CMake and Ninja
RUN apt-get update && apt-get install -y cmake ninja-build \
    && rm -rf /var/lib/apt/lists/*

# Set project directory
WORKDIR /app

# Copy SintaLend source code
COPY . .

# Build the C++ backend
RUN cmake -S . -B build -DCMAKE_BUILD_TYPE=Release \
    && cmake --build build -j2

# Start the backend
CMD ["/app/build/sintalend"]
    