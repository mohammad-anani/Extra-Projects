#pragma once

#include <iostream>
#include "DoublyLinkedList.h"
using namespace std;

//Stack class that accepts any data type T,it uses DoublyLinkedList as underlying data structure
template <class T>
class Stack
{
	DoublyLinkedList<T> MyList;

public:

	void Push(T Item)
	{
		MyList.InsertAtRear(Item);
	}

	T Pop()
	{
		T popped = MyList.GetRear();
		MyList.DeleteRear();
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

	T Top()
	{
		return MyList.GetRear();
	}

	void Clear()
	{
		MyList.Clear();
	}
};
