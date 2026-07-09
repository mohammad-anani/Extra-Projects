Create Database CarRental;
Use CarRental;

-- Drop Database CarRental;

-- 1. Persons table
CREATE TABLE Persons (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    FullName VARCHAR(255) NOT NULL,
    Phone VARCHAR(20),
    DateOfBirth DATE NOT NULL,
    UserName VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL
);

-- 2. Customers table
CREATE TABLE Customers (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    PersonID INT NOT NULL,
    DriverLicenseNumber varChar(30) NOT NULL,
    FOREIGN KEY (PersonID) REFERENCES Persons(ID) ON DELETE CASCADE
);

-- 3. Branches table
CREATE TABLE Branches (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Location VARCHAR(255) NOT NULL
);

-- 4. VehicleModels table
CREATE TABLE VehicleModels (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Company VARCHAR(100) NOT NULL,
    Brand VARCHAR(100) NOT NULL,
    ModelYear INT NOT NULL,
    PricePerDay FLOAT NOT NULL
);

-- 5. Vehicles table
CREATE TABLE Vehicles (
    SerialNo INT PRIMARY KEY,
    BranchID INT NOT NULL,
    VehicleModelID INT NOT NULL,
    LicensePlateNumber VARCHAR(20) NOT NULL,
    Color VARCHAR(50),
    ImagePath VARCHAR(255),
    FOREIGN KEY (BranchID) REFERENCES Branches(ID) ON DELETE CASCADE,
    FOREIGN KEY (VehicleModelID) REFERENCES VehicleModels(ID) ON DELETE CASCADE
);

-- 6. Employees table
CREATE TABLE Employees (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    PersonID INT NOT NULL,
    BranchID INT NOT NULL,
    HireDate DATE NOT NULL,
    Salary FLOAT NOT NULL,
    FOREIGN KEY (PersonID) REFERENCES Persons(ID) ON DELETE CASCADE,
    FOREIGN KEY (BranchID) REFERENCES Branches(ID) ON DELETE CASCADE
);

-- 7. Rentals table
CREATE TABLE Rentals (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    VehicleID INT NOT NULL,
    CustomerID INT NOT NULL,
    RentDate DATE NOT NULL,
    DueDate DATE NOT NULL,
    ActualReturnDate DATE,
    CreatedByEmployeeID INT NOT NULL,
    FOREIGN KEY (VehicleID) REFERENCES Vehicles(SerialNo) ON DELETE CASCADE,
    FOREIGN KEY (CustomerID) REFERENCES Customers(ID) ON DELETE CASCADE,
    FOREIGN KEY (CreatedByEmployeeID) REFERENCES Employees(ID) ON DELETE CASCADE
);

-- 8. Payments table
CREATE TABLE Payments (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    RentalID INT NOT NULL,
    Method VARCHAR(50) NOT NULL,
    Amount FLOAT NOT NULL,
    Date DATE NOT NULL,
    FOREIGN KEY (RentalID) REFERENCES Rentals(ID) ON DELETE CASCADE
);


-- 9. Feedbacks table
CREATE TABLE Feedbacks (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    RentalID INT NOT NULL,
    Rating FLOAT NOT NULL,
    Notes VARCHAR(500) Default(""),
    FOREIGN KEY (RentalID) REFERENCES Rentals(ID) ON DELETE CASCADE
);

-- 10. Invoices table
CREATE TABLE Invoices (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    RentalID INT NOT NULL,
    Description VARCHAR(255) NOT NULL ,
    Amount FLOAT NOT NULL,
    FOREIGN KEY (RentalID) REFERENCES Rentals(ID) ON DELETE CASCADE
);

