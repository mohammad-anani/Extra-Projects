USE CarRental;

-- 1. Persons
INSERT INTO Persons (FullName, Phone, DateOfBirth, UserName, Password) VALUES
('John Smith', '96170123456', '1990-05-15', 'johnsmith', 'pass123'),
('Emma Johnson', '96170123457', '1988-09-22', 'emmaj', 'pass123'),
('Michael Brown', '96170123458', '1995-02-10', 'michaelb', 'pass123'),
('Olivia Davis', '96170123459', '1992-12-05', 'oliviad', 'pass123'),
('William Miller', '96170123460', '1985-07-18', 'williamm', 'pass123');

-- 2. Customers (PersonID references Persons.ID)
INSERT INTO Customers (PersonID, DriverLicenseNumber) VALUES
(1, '1234567890'),
(2, '2345678901'),
(3, '3456789012');

-- 3. Branches
INSERT INTO Branches (Location) VALUES
('Beirut Downtown'),
('Hamra Street'),
('Dbayeh'),
('Jounieh'),
('Saida');

-- 4. VehicleModels
INSERT INTO VehicleModels (Company, Brand, ModelYear, PricePerDay) VALUES
('Toyota', 'Corolla', 2022, 50),
('Honda', 'Civic', 2021, 55),
('Ford', 'Focus', 2020, 45),
('BMW', 'X3', 2023, 120),
('Mercedes', 'C-Class', 2022, 130);


-- 5. Vehicles (BranchID references Branches.ID, VehicleModelID references VehicleModels.ID)
INSERT INTO Vehicles (SerialNo, BranchID, VehicleModelID, LicensePlateNumber, Color, ImagePath) VALUES
(1001, 1, 1, 'BE12345', 'White', 'toyota_corolla.jpg'),
(1002, 2, 2, 'BE12346', 'Black', 'honda_civic.jpg'),
(1003, 3, 3, 'BE12347', 'Red', 'ford_focus.jpg'),
(1004, 4, 4, 'BE12348', 'Blue', 'bmw_x3.jpg'),
(1005, 5, 5, 'BE12349', 'Silver', 'mercedes_c.jpg');


-- 6. Employees (PersonID references Persons.ID, BranchID references Branches.ID)
INSERT INTO Employees (PersonID, BranchID, HireDate, Salary) VALUES
(4, 4, '2022-07-25', 2500),
(5, 5, '2018-09-30', 2300);

-- 7. Rentals (VehicleID references Vehicles.SerialNo, CustomerID references Customers.ID, CreatedByEmployeeID references Employees.ID)
INSERT INTO Rentals (VehicleID, CustomerID, RentDate, DueDate, ActualReturnDate, CreatedByEmployeeID) VALUES
(1001, 1, '2025-11-01', '2025-11-05', '2025-11-04', 1),
(1002, 2, '2025-11-02', '2025-11-06', '2025-11-06', 2),
(1003, 3, '2025-11-03', '2025-11-08', '2025-11-07', 1),
(1004, 2, '2025-11-04', '2025-11-10', NULL, 2),
(1005, 1, '2025-11-05', '2025-11-12', NULL, 1);

-- 8. Payments (RentalID references Rentals.ID)
INSERT INTO Payments (RentalID, Method, Amount, Date) VALUES
(1, 'Credit Card', 200, '2025-11-01'),
(2, 'Cash', 220, '2025-11-02'),
(3, 'Credit Card', 180, '2025-11-03'),
(4, 'Bank Transfer', 300, '2025-11-04'),
(5, 'Credit Card', 350, '2025-11-05');

-- 9. Feedbacks (RentalID references Rentals.ID)
INSERT INTO Feedbacks (RentalID, Rating, Notes) VALUES
(1, 4.5, 'Good service'),
(2, 5, 'Excellent car condition'),
(3, 3.5, 'Average experience'),
(4, 4, ''),
(5, 5, 'Very satisfied');

-- 10. Invoices (RentalID references Rentals.ID)
INSERT INTO Invoices (RentalID, Description, Amount) VALUES
(1, 'Rental fee', 200),
(2, 'Rental fee', 220),
(3, 'Rental fee', 180),
(4, 'Rental fee', 300),
(5, 'Rental fee', 350);
