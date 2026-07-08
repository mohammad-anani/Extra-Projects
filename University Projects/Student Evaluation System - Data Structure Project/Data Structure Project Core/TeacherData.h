#pragma once
#include <iostream>
#include "Teacher.h"
#include "DynamicArray.h"
#include "Settings.h"

#include <mysqlx/xdevapi.h>
namespace m = mysqlx;
using namespace std;

static class TeacherData
{
public:

	static int latestTeacherID;
	static int latestScheduleID;

	static void Load(DynamicArray<Teacher>& Teachers)
	{
		latestScheduleID = 0;
		latestTeacherID = 0;

		try
		{
			m::Session session(Settings::HOST, Settings::PORT, Settings::USER, Settings::PASSWORD, Settings::DB_NAME);
			m::Schema db = session.getSchema(Settings::DB_NAME);

			m::Table teacherTable = db.getTable("Teachers");
			m::RowResult tRes = teacherTable.select("ID", "FullName", "Age", "Email", "Salary").execute();

			int index = 0;
			for (m::Row tRow : tRes)
			{
				Teacher teacher(
					tRow[0].get<int>(),
					tRow[1].get<string>(),
					tRow[2].get<int>(),
					tRow[3].get<string>(),
					tRow[4].get<float>()
				);

				int teacherID = teacher.getID();

				if (teacher.getID() > latestTeacherID)
					latestTeacherID = teacher.getID();

				// Load schedules for this teacher
				m::Table schedTable = db.getTable("Schedules");
				m::RowResult sRes = schedTable.select("ID", "WeekDay", "From_Time", "To_Time", "Subject")
					.where("TeacherID=:id")
					.bind("id", teacherID)
					.execute();

				for (m::Row sRow : sRes)
				{
					Schedule sched(sRow[0].get<int>(), sRow[1].get<string>(), sRow[2].get<string>(), sRow[3].get<string>(), sRow[4].get<string>());

					if (sched.getID() > latestScheduleID)
						latestScheduleID = sched.getID();

					teacher.getSchedules().InsertAtRear(sched);
				}

				// Load feedbacks for this teacher
				m::Table fbTable = db.getTable("Feedbacks");
				m::RowResult fRes = fbTable.select("ID", "Rating", "Notes")
					.where("TeacherID=:id")
					.bind("id", teacherID)
					.execute();

				for (m::Row fRow : fRes)
				{
					Feedback fb(fRow[0].get<int>(), fRow[1].get<float>(), fRow[2].get<string>());

					//add to average rating here instead of recalculating each time it's requested, which makes avg access O(1)
					teacher.addToAverageRating(fb.getRate());
					teacher.getFeedbacks().InsertAtRear(fb);
				}

				// Add fully populated teacher to array
				Teachers.At(index++) = (teacher);
			}

			session.close();
		}
		catch (...) { cerr << "Error loading teachers" << endl; }
	}

	static void Save(DynamicArray<Teacher>& Teachers)
	{
		try
		{
			m::Session session(Settings::HOST, Settings::PORT, Settings::USER, Settings::PASSWORD, Settings::DB_NAME);
			m::Schema db = session.getSchema(Settings::DB_NAME);
			m::Table tTable = db.getTable("Teachers");
			m::Table sTable = db.getTable("Schedules");
			m::Table fTable = db.getTable("Feedbacks");

			if (Teachers.GetSize() > 0)
			{
				//list of IDs to keep
				string idList = "";
				for (int i = 0; i < Teachers.GetSize(); i++)
				{
					idList += to_string(Teachers.At(i).getID());
					if (i < Teachers.GetSize() - 1)
						idList += ",";
				}

				//delete teachers with IDs not in the list. No need to delete schedules and feedbacks due to ON DELETE CASCADE
				string deleteQuery =
					"DELETE FROM Teachers WHERE ID NOT IN (" + idList + ")";

				session.sql(deleteQuery).execute();
			}
			else
			{
				// If no teachers in memory, delete ALL teachers from DB
				session.sql("DELETE FROM Teachers").execute();
			}

			for (int i = 0; i < Teachers.GetSize(); i++)
			{
				Teacher& t = Teachers.At(i);

				if (t.isMarkedForInsert())
				{
					tTable.insert("ID", "FullName", "Age", "Email", "Salary").values(
						t.getID(), t.getFullName(), t.getAge(), t.getEmail(), t.getSalary()
					).execute();
				}

				// For each teacher , insert new schedules and feedbacks if not added
				for (int j = 0; j < t.getSchedules().GetSize(); j++)
				{
					Schedule& s = t.getSchedules().At(j);
					if (s.isMarkedForInsert())
					{
						sTable.insert("ID", "WeekDay", "From_Time", "To_Time", "Subject", "TeacherID").values(
							s.getID(), s.getWeekDay(), s.getFromTime(), s.getToTime(), s.getSubject(), t.getID()
						).execute();
					}
				}

				for (int j = 0; j < t.getFeedbacks().GetSize(); j++)
				{
					Feedback& f = t.getFeedbacks().At(j);
					if (f.getID() == -1)
					{
						//feedback ID is auto incremented from database
						int newID = fTable.insert("Rating", "Notes", "TeacherID").values(
							f.getRate(), f.getNotes(), t.getID()
						).execute().getAutoIncrementValue();
						f.CopyWithID(newID);
					}
				}
			}

			session.close();
		}
		catch (...) { cerr << "Error saving teachers and related data" << endl; }
	}

	static int incrementTeacherID()
	{
		return ++latestTeacherID;
	}

	static int incrementScheduleID()
	{
		return ++latestScheduleID;
	}
};
