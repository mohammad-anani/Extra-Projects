#pragma once
#include <iostream>
#include "Student.h"
#include "DynamicArray.h"
#include <mysqlx/xdevapi.h>
#include "Settings.h"

//renamed mysqlx namespace to remove ambiguity with std namespace
namespace m = mysqlx;
using namespace std;

//This class handles loading and saving Student data to/from the database
static class StudentData
{
public:

	//store latest ID for next inserted object new ID
	static int latestID;

	static void Load(DynamicArray<Student>& Students)
	{
		latestID = 0;

		//try-catch block to handle any database connection errors
		try
		{
			m::Session session(Settings::HOST, Settings::PORT, Settings::USER, Settings::PASSWORD, Settings::DB_NAME);
			m::Schema db = session.getSchema(Settings::DB_NAME);
			m::Table myTable = db.getTable("Students");
			m::RowResult res = myTable.select("ID", "FullName", "Age", "Major", "Year").execute();

			int i = 0;
			for (m::Row row : res) {
				Student student(row[0].get<int>(), row[1].get<string>(), row[2].get<int>(), row[3].get<string>(), row[4].get<int>());

				if (student.getID() > latestID)
					latestID = student.getID();

				Students.At(i) = student;
				i++;
			}
			session.close();
		}
		catch (...) { cerr << "Error loading students" << endl; }
	}

	static void Save(DynamicArray<Student>& Students)
	{
		try
		{
			m::Session session(Settings::HOST, Settings::PORT, Settings::USER, Settings::PASSWORD, Settings::DB_NAME);
			m::Schema db = session.getSchema(Settings::DB_NAME);
			m::Table myTable = db.getTable("Students");

			for (int i = 0; i < Students.GetSize(); i++)
			{
				if (Students.At(i).isMarkedForInsert())
				{
					myTable.insert("ID", "FullName", "Age", "Major", "Year").values(Students.At(i).getID(),
						Students.At(i).getFullName(), Students.At(i).getAge(), Students.At(i).getMajor(), Students.At(i).getYear()
					).execute();

					break;
				}
			}
			session.close();
		}
		catch (...) { cerr << "Error saving students" << endl; }
	}

	static int incrementID()
	{
		return ++latestID;
	}
};
