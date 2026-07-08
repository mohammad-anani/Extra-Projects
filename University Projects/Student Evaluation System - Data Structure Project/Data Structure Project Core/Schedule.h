#pragma once
#include "BusinessAPI.h"
#include <iostream>
using namespace std;

class BUSINESS_API Schedule
{
private:
	int ID;
	string From_Time;
	string To_Time;
	string WeekDay;
	string Subject;
	bool markedForInsert;

public:
	Schedule()
	{
		ID = -1;
		From_Time = "";
		To_Time = "";
		WeekDay = "";
		Subject = "";
		markedForInsert = true;
	}

	Schedule(int id, string weekday, string from, string to, string subject)
	{
		ID = id;
		From_Time = from;
		To_Time = to;
		WeekDay = weekday;
		Subject = subject;
		markedForInsert = false;
	}

	int getID() { return ID; }
	string getFromTime() { return From_Time; }
	string getToTime() { return To_Time; }
	string getWeekDay() { return WeekDay; }
	string getSubject() { return Subject; }
	bool isMarkedForInsert() { return markedForInsert; }
	void setID(int id) { ID = id; }
	void setFromTime(string from) { From_Time = from; }
	void setToTime(string to) { To_Time = to; }
	void setWeekDay(string day) { WeekDay = day; }
	void setSubject(string sub) { Subject = sub; }
};
