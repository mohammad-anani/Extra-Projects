#pragma once

#include <iostream>
using namespace std;

//Dynamic Array that accepts any data type T
//Some explantions are omitted as they are similar to those in DoublyLinkedList.h
template <class T>
class DynamicArray
{
private:
	int Size;
	T* arr = nullptr;

public:

	//allocate memory for the array in the constructor
	DynamicArray(int size = 0)
	{
		if (size < 0) size = 0;
		Size = size;
		arr = (Size > 0) ? new T[Size] : nullptr;
	}

	const int GetSize() const { return Size; }
	bool IsEmpty() { return Size == 0; }

	void Clear()
	{
		delete[] arr;
		arr = nullptr;
		Size = 0;
	}

	bool DeleteAt(int index)
	{
		if (index < 0 || index >= Size) return false;
		int newSize = Size - 1;
		T* temp = new T[newSize];
		for (int i = 0; i < index; i++)
			temp[i] = arr[i];
		for (int i = index + 1; i < Size; i++)
			temp[i - 1] = arr[i];
		delete[] arr;
		arr = temp;
		Size = newSize;
		return true;
	}

	bool InsertAt(int index, T value)
	{
		if (index < 0 || index > Size) return false;
		int newSize = Size + 1;
		T* temp = new T[newSize];
		for (int i = 0; i < index; i++)
			temp[i] = arr[i];
		temp[index] = value;
		for (int i = index; i < Size; i++)
			temp[i + 1] = arr[i];
		delete[] arr;
		arr = temp;
		Size = newSize;
		return true;
	}

	T& At(int index)
	{
		T obj;
		if (index < 0 || index >= Size) return obj;

		return arr[index];
	}

	~DynamicArray()
	{
		Clear();
	}

	bool InsertAtRear(T value)
	{
		return InsertAt(Size, value);
	}

	void Initialize(int newSize)
	{
		if (newSize < 0) newSize = 0;

		delete[] arr;

		Size = newSize;
		arr = (Size > 0) ? new T[Size] : nullptr;
	}

	T& GetFront()
	{
		return At(0);
	}

	T& GetRear()
	{
		return At(Size - 1);
	}
};
