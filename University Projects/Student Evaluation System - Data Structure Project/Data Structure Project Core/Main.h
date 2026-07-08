#pragma once
#include "BusinessAPI.h"
#include <iostream>
using namespace std;
#include "MainData.h"
#include "TeacherData.h"
#include "StudentData.h"

//this is the main class that contains all the business logic of the system
class BUSINESS_API Main
{
public:
	MainData AppData;

	void SaveData()
	{
		AppData.SaveData();
	}

	// Add Methods
	bool AddTeacher(Teacher teacher)
	{
		return AppData.Teachers.InsertAtRear(teacher);
	}

	bool AddStudent(Student student)
	{
		return AppData.Students.InsertAtRear(student);
	}

	bool AddSchedule(int teacherid, Schedule schedule)
	{
		int index = FindTeacherIndexByID(teacherid);
		if (index == -1)return false;
		AppData.Teachers.At(index).getSchedules().InsertAtRear(schedule);
		return true;
	}

	//Incrementing ID methods for adding
	int IncrementStudentID()
	{
		return StudentData::incrementID();
	}

	int IncrementTeacherID()
	{
		return TeacherData::incrementTeacherID();
	}

	int IncrementScheduleID()
	{
		return TeacherData::incrementScheduleID();
	}

	// Find Methods

	//binary search O(log n)
	int FindTeacherIndexByID(int id)
	{
		int left = 0;
		int right = AppData.Teachers.GetSize() - 1;

		while (left <= right)
		{
			int mid = (left + right) / 2;
			int midID = AppData.Teachers.At(mid).getID();

			if (midID == id) return mid;
			else if (midID < id) left = mid + 1;
			else right = mid - 1;
		}

		return -1;
	}

	// Delete Methods

	bool DeleteTeacher(int id)
	{
		int teacherIndex = FindTeacherIndexByID(id);
		if (teacherIndex == -1)return false;

		AppData.Teachers.DeleteAt(teacherIndex);
		return true;
	}

	//Login Method
	bool Login(string username, string password)
	{
		if (username == AppData.Admin.getUsername() && password == AppData.Admin.getPassword())

			return true;

		return false;
	}

	//Feedback Queue Methods
	void RequestFeedback(Feedback feedback)
	{
		AppData.FeedbacksQueue.Push(feedback);
	}

	//if approved, the feedback is added to the teacher's feedback list and the average rating is updated
	bool ApproveFeedback()
	{
		if (AppData.FeedbacksQueue.IsEmpty())
			return false;

		Feedback feedback = AppData.FeedbacksQueue.Front();

		int teacherIndex = FindTeacherIndexByID(feedback.getTeacherID());
		if (teacherIndex == -1)return false;

		AppData.Teachers.At(teacherIndex).addToAverageRating(feedback.getRate());
		AppData.Teachers.At(teacherIndex).getFeedbacks().InsertAtRear(feedback);

		AppData.FeedbacksQueue.Pop();
		return true;
	}

	//if rejected, the feedback is simply removed from the queue
	bool RejectFeedback()
	{
		if (AppData.FeedbacksQueue.IsEmpty())
			return false;

		AppData.FeedbacksQueue.Pop();
		return true;
	}

	//access the current feedback request(top of the queue that will be popped later)
	Feedback GetCurrentFeedbackRequest()
	{
		Feedback f;

		if (AppData.FeedbacksQueue.IsEmpty())
			return f;

		return AppData.FeedbacksQueue.Front();
	}

	// Undo/Redo Stack Methods

	//when the text changes, push the new text to the undo stack and clear the redo stack
	void ChangeText(string newText)
	{
		AppData.UndoStack.Push(newText);
		AppData.RedoStack.Clear();
	}

	//undo the last text change by popping the undo stack and pushing the popped text to the redo stack and returning the new top of the undo stack
	string Undo()
	{
		if (AppData.UndoStack.IsEmpty()) return "";

		string current = AppData.UndoStack.Pop();
		AppData.RedoStack.Push(current);

		return AppData.UndoStack.IsEmpty() ? "" : AppData.UndoStack.Top();
	}

	string Redo()
	{
		if (AppData.RedoStack.IsEmpty()) return "";

		string redoText = AppData.RedoStack.Pop();
		AppData.UndoStack.Push(redoText);

		return redoText;
	}

	// Get Mehtods
	DynamicArray<Teacher>& GetTeachers()
	{
		return AppData.Teachers;
	}

	DynamicArray<Student>& GetStudents()
	{
		return AppData.Students;
	}

	// Sort Methods

	//Bubble Sort Ascending O(n^2)
	//if no swaps are made in a pass, the array is sorted and we can break early, which gives a best-case time complexity of O(n)
	void SortTeachersByName()
	{
		bool isSorted = true;
		if (AppData.Teachers.GetSize() < 2)return;

		for (int i = 0; i < AppData.Teachers.GetSize() - 1; i++)
		{
			bool isSorted = true;
			for (int j = 0; j < AppData.Teachers.GetSize() - i - 1; j++)
			{
				if (AppData.Teachers.At(j).getFullName() > AppData.Teachers.At(j + 1).getFullName())
				{
					Teacher::Swap(AppData.Teachers.At(j), AppData.Teachers.At(j + 1));
					isSorted = false;
				}
			}
			if (isSorted)break;
		}
	}

	//Selection Sort Ascending O(n^2)
	//if in the first pass,we swap n times,then each element x is greater than or equal to all elements after it,meaning the array is already sorted,we can break early
	//this gives a best-case time complexity of O(n)
	void SortStudentsByName()
	{
		if (AppData.Students.GetSize() < 2)return;

		for (int i = 0; i < AppData.Students.GetSize() - 1; i++)
		{
			int maxChangeCount = 0;
			int maxIndex = 0;
			for (int j = 1; j <= AppData.Students.GetSize() - 1 - i; j++)
			{
				if (AppData.Students.At(j).getFullName() >= AppData.Students.At(maxIndex).getFullName())
				{
					maxIndex = j;
					maxChangeCount++;
				}
			}

			if (i == 0 && maxChangeCount == AppData.Students.GetSize() - 1)
				break;

			if (maxIndex != AppData.Students.GetSize() - 1 - i)
			{
				AppData.Students.At(maxIndex).swap(AppData.Students.At(AppData.Students.GetSize() - 1 - i));
			}
		}
	}

	//Insertion Sort Ascending O(n^2)
	//if in every pass, the current element is greater than or equal to the last sorted element, we can break early
	//this gives a best-case time complexity of O(n)
	void SortTeachersByID()
	{
		if (AppData.Teachers.GetSize() < 2)return;

		for (int i = 1; i < AppData.Teachers.GetSize(); i++)
		{
			for (int j = i - 1; j >= 0; j--)
			{
				if (j == i - 1)
				{
					if (AppData.Teachers.At(j).getID() <= AppData.Teachers.At(j + 1).getID())
					{
						break;
					}
				}

				if (AppData.Teachers.At(j).getID() > AppData.Teachers.At(j + 1).getID())
				{
					Teacher::Swap(AppData.Teachers.At(j), AppData.Teachers.At(j + 1));
				}
			}
		}
	}

	//Quick Sort O(n log n)

	int partition(int left, int right)
	{
		Student pivot = AppData.Students.At(right);

		int i = left - 1;

		for (int j = left; j < right; j++)
		{
			if (AppData.Students.At(j).getID() < pivot.getID())
			{
				i++;
				Student temp = AppData.Students.At(i);
				AppData.Students.At(i) = AppData.Students.At(j);
				AppData.Students.At(j) = temp;
			}
		}

		AppData.Students.At(right).swap(AppData.Students.At(i + 1));

		return i + 1;
	}

	void quickSort(int left, int right)
	{
		if (left < right)
		{
			int pi = partition(left, right);
			quickSort(left, pi - 1);
			quickSort(pi + 1, right);
		}
	}

	void SortStudentsByID()
	{
		if (AppData.Students.GetSize() < 2)return;
		quickSort(0, AppData.Students.GetSize() - 1);
	}

	//Merge Sort O(n log n)

	void merge(int left, int mid, int right)
	{
		int n1 = mid - left + 1;
		int n2 = right - mid;

		DynamicArray<Teacher> L(n1);
		DynamicArray<Teacher> R(n2);

		for (int i = 0; i < n1; i++)
			L.At(i) = AppData.Teachers.At(left + i);

		for (int j = 0; j < n2; j++)
			R.At(j) = AppData.Teachers.At(mid + 1 + j);

		int i = 0, j = 0, k = left;

		while (i < n1 && j < n2)
		{
			if (L.At(i).getAverageRating() > R.At(j).getAverageRating())
			{
				AppData.Teachers.At(k++) = (L.At(i++));
			}
			else
			{
				AppData.Teachers.At(k++) = (R.At(j++));
			}
		}

		while (i < n1)
		{
			AppData.Teachers.At(k++) = (L.At(i++));
		}

		while (j < n2)
		{
			AppData.Teachers.At(k++) = (R.At(j++));
		}
	}
	void mergeSort(int left, int right)
	{
		if (left < right)
		{
			int mid = (left + right) / 2;
			mergeSort(left, mid);
			mergeSort(mid + 1, right);
			merge(left, mid, right);
		}
	}

	void SortTeachersByRating()
	{
		if (AppData.Teachers.GetSize() < 2)return;
		mergeSort(0, AppData.Teachers.GetSize() - 1);
	}
};
