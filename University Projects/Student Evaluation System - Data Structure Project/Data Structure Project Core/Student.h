#pragma once
#include "BusinessAPI.h"
#include <iostream>
using namespace std;

class BUSINESS_API Student
{
private:
	int ID;
	string FullName;
	int Age;
	string Major;
	int Year;
	bool  markedForInsert;

public:
	Student()
	{
		ID = -1;
		FullName = "";
		Age = -1;
		Major = "";
		Year = -1;
		markedForInsert = true;
	}

	Student(int id, string name, int age, string major, int year)
	{
		ID = id;
		FullName = name;
		Age = age;
		Major = major;
		Year = year;
		markedForInsert = false;
	}

	void swap(Student& other)
	{
		using std::swap;
		swap(ID, other.ID);
		swap(FullName, other.FullName);
		swap(Age, other.Age);
		swap(Major, other.Major);
		swap(Year, other.Year);
		swap(markedForInsert, other.markedForInsert);
	}

	int getID() { return ID; }
	string getFullName() { return FullName; }
	int getAge() { return Age; }
	int getYear() { return Year; }
	bool isMarkedForInsert() { return markedForInsert; }
	string getMajor() { return Major; }
	void setID(int id) { ID = id; }
	void setFullName(string name) { FullName = name; }
	void setAge(int age) { Age = age; }
	void setYear(int year) { Year = year; }
	void setMajor(string major) { Major = major; }
};
