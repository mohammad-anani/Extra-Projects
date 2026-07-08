#pragma once

#include <iostream>
#include "DoublyLinkedList.h"
using namespace std;

//Queue class that accepts any data type T,it uses DoublyLinkedList as underlying data structure
template <class T>
class Queue
{
	DoublyLinkedList <T> MyList;

public:

	void Push(T Item)
	{
		MyList.InsertAtRear(Item);
	}

	T Pop()
	{
		T popped = MyList.GetFront();
		MyList.DeleteFront();
		return popped;
	}

	int Size()
	{
		return MyList.GetSize();
	}

	bool IsEmpty()
	{
		return MyList.IsEmpty();
	}

	T Front()
	{
		return MyList.GetFront();
	}

	T Back()
	{
		return MyList.GetRear();
	}

	void Clear()
	{
		MyList.Clear();
	}
};
