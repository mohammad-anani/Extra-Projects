#pragma once

#include <string>
#include "Teacher.h"
#include "Student.h"
#include "Admin.h"
#include "AdminData.h"
#include "TeacherData.h"
#include "StudentData.h"
#include "Queue.h"
#include "Stack.h"
#include "DynamicArray.h"
#include <mysqlx/xdevapi.h>
namespace m = mysqlx;
using namespace std;

//this is the storage class for the whole system data
class MainData
{
	//Mainly used to know how much memory to allocate for dynamic arrays
	int GetTableRowCount(string tableName)
	{
		int rowCount = 0;

		try
		{
			m::Session session(Settings::HOST, Settings::PORT, Settings::USER, Settings::PASSWORD, Settings::DB_NAME);

			m::Schema db = session.getSchema(Settings::DB_NAME);
			m::Table myTable = db.getTable(tableName);

			size_t count = myTable.count();
			rowCount = static_cast<int>(count);

			session.close();
		}
		catch (const mysqlx::Error& err) {
			cerr << "Error: " << err.what() << endl;
		}
		catch (exception& ex) {
			cerr << "STD Exception: " << ex.what() << endl;
		}
		catch (...) {
			cerr << "Unknown error!" << endl;
		}

		return rowCount;
	};

public:

	DynamicArray<Teacher> Teachers;
	DynamicArray<Student> Students;
	Admin Admin;

	//feedback will be stored in a queue,then approved one by one by admin
	Queue<Feedback> FeedbacksQueue;

	//during a feedback request, the notes text field changes will be stored in undo and redo stacks
	Stack<string> UndoStack;
	Stack<string> RedoStack;

	MainData()
	{
		int teacherCount = GetTableRowCount("Teachers");
		int studentCount = GetTableRowCount("Students");
		Teachers.Clear();
		Students.Clear();
		Teachers.Initialize(teacherCount);
		Students.Initialize(studentCount);
		LoadData();
	};

	//Load the whole system data from the database
	void LoadData()
	{
		if (Teachers.GetSize() > 0)
		{
			TeacherData::Load(Teachers);
		}

		if (Students.GetSize() > 0)
			StudentData::Load(Students);

		Admin = AdminData::Load();
	};

	//Save the whole system data to the database
	void SaveData()
	{
		TeacherData::Save(Teachers);
		StudentData::Save(Students);
	}
};
