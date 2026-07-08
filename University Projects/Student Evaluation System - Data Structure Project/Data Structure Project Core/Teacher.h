#pragma once
#include "BusinessAPI.h"
#include <iostream>
#include "DoublyLinkedList.h"
#include "Schedule.h"
#include "Feedback.h"

using namespace std;

class BUSINESS_API Teacher
{
private:
	int ID;
	string FullName;
	int Age;
	string Email;
	float Salary;
	float AverageRating;

	// Lists of schedules and feedbacks
	DoublyLinkedList<Schedule> Schedules;
	DoublyLinkedList<Feedback> Feedbacks;

	// Flag to mark for insertion,when true the teacher will be added to database on next save
	bool markedForInsert;

public:

	Teacher()
	{
		ID = -1;
		FullName = "";
		Age = -1;
		AverageRating = 0.0f;
		Email = "";
		Salary = -1;
		markedForInsert = true;
	}

	Teacher(int id, const string name, int age, const string email, float salary)
	{
		ID = id;
		FullName = name;
		Age = age;
		AverageRating = 0.0f;
		Email = email;
		Salary = salary;
		markedForInsert = false;
	}

	int getID() const { return ID; }
	const string getFullName() const { return FullName; }
	int getAge() const { return Age; }
	const string getEmail() const { return Email; }
	float getSalary() const { return Salary; }
	bool isMarkedForInsert() { return markedForInsert; }
	float getAverageRating() const { return Feedback::RoundTo1Decimal(AverageRating); }
	//returning by reference to allow modification to the lists
	DoublyLinkedList<Schedule>& getSchedules() { return Schedules; }
	DoublyLinkedList<Feedback>& getFeedbacks() { return Feedbacks; }

	//const versions for read-only access,used to prevent compiler errors in certain situations
	const DoublyLinkedList<Schedule>& getSchedules_CONST() const { return Schedules; }
	const DoublyLinkedList<Feedback>& getFeedbacks_CONST() const { return Feedbacks; }

	void setID(int id) { ID = id; }
	void setAverageRating(float rating) { AverageRating = rating; }

	//to be called before inserting a new feedback
	void addToAverageRating(float rating) {
		int newCount = Feedbacks.GetSize() + 1;
		if (newCount > 0) {
			float currentSum = AverageRating * Feedbacks.GetSize();
			AverageRating = Feedback::RoundTo1Decimal((currentSum + rating) / newCount);
		}
		else {
			AverageRating = Feedback::RoundTo1Decimal(rating);
		}
	}

	void setFullName(const string& name) { FullName = name; }
	void setAge(int age) { Age = age; }
	void setEmail(const string& email) { Email = email; }
	void setSalary(float salary) { Salary = salary; }

	//When i write teacher1 = teacher2, this operator is called. wee added it because without it,the object will get the normal members
	// but the lists will simply copy the pointers,causing both objects to share the same lists which is not desired.
	Teacher& operator=(const Teacher& other)
	{
		if (this == &other)
			return *this;

		ID = other.ID;
		FullName = other.FullName;
		Age = other.Age;
		Email = other.Email;
		Salary = other.Salary;
		AverageRating = other.getAverageRating();
		markedForInsert = other.markedForInsert;

		// Deep copy lists
		Schedules.Clear();
		Feedbacks.Clear();

		for (int i = 0; i < other.getSchedules_CONST().GetSize(); i++)
			Schedules.InsertAtRear(other.getSchedules_CONST().At(i));

		for (int i = 0; i < other.getFeedbacks_CONST().GetSize(); i++)
			Feedbacks.InsertAtRear(other.getFeedbacks_CONST().At(i));

		return *this;
	}

	static void Swap(Teacher& a, Teacher& b)
	{
		using std::swap;
		swap(a.ID, b.ID);
		swap(a.FullName, b.FullName);
		swap(a.Age, b.Age);
		swap(a.Email, b.Email);
		swap(a.Salary, b.Salary);
		swap(a.markedForInsert, b.markedForInsert);
		swap(a.AverageRating, b.AverageRating);
		a.Schedules.swap(b.Schedules);
		a.Feedbacks.swap(b.Feedbacks);
	}
};
