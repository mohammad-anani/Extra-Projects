#pragma once
#include "BusinessAPI.h"
#include <iostream>
using namespace std;

//added BUSINESS_API to export the class in the DLL to the GUI project
class BUSINESS_API Feedback
{
private:
	int ID;
	float Rate;
	string Notes;
	int TeacherID;

public:

	const static float RoundTo1Decimal(float value) {
		return round(value * 10.0f) / 10.0f;
	}

	Feedback()
	{
		ID = -1;
		Rate = -1;
		Notes = "";
	}

	Feedback(int id, float rate, string notes)
	{
		ID = id;
		Rate = rate;
		Notes = notes;
	}

	//dummy bool parameter to differentiate from the other constructor
	Feedback(int teacherid, float rate, string notes, bool hi)
	{
		ID = -1;
		TeacherID = teacherid;
		Rate = rate;
		Notes = notes;
	}

	int getID() { return ID; }
	const float getRate() const { return RoundTo1Decimal(Rate); }
	string getNotes() { return Notes; }
	int getTeacherID() { return TeacherID; }

	void setTeacherID(int teacherID) { TeacherID = teacherID; }
	void setID(int id) { ID = id; }
	void setRate(float rate) { Rate = rate; }
	void setNotes(string notes) { Notes = notes; }

	//Create a copy of this Feedback with a new ID because assigning ID directly would affect the original object
	Feedback CopyWithID(int id)
	{
		return Feedback(id, this->Rate, this->Notes);
	}
};
