#pragma once
#include <iostream>
using namespace std;

//Doubly Linked List that accepts any data type T
template <class T>
class DoublyLinkedList
{
public:

private:
	struct Node {
		T value;
		Node* next;
		Node* prev;
	};

	int Size = 0;
	Node* head = nullptr;
	Node* tail = nullptr;

	//These methods are private to abstracting Node handling from the user
	Node* GetNode(int Index)
	{
		if (Index < 0 || Index >= Size) return nullptr;

		Node* Current = head;
		for (int i = 0; i < Index; i++)
			Current = Current->next;

		return Current;
	}

	//Some methods need const correctness, they are added for error prevention only
	const Node* GetNode(int Index) const
	{
		if (Index < 0 || Index >= Size) return nullptr;

		const Node* Current = head;
		for (int i = 0; i < Index; i++)
			Current = Current->next;

		return Current;
	}

	bool InsertAfter(Node* current, const T& value)
	{
		if (current == nullptr) return false;

		Node* newNode = new Node{ value, current->next, current };

		if (current->next != nullptr)
			current->next->prev = newNode;
		else
			tail = newNode;

		current->next = newNode;
		Size++;
		return true;
	}

	void DeleteNode(Node* node)
	{
		if (!node) return;

		if (node == head) head = node->next;
		if (node == tail) tail = node->prev;

		if (node->next) node->next->prev = node->prev;
		if (node->prev) node->prev->next = node->next;

		delete node;
		Size--;
	}

public:

	//Note that these public methods return and receive values of type T, not Node*
	void InsertAtFront(const T& value)
	{
		Node* newNode = new Node{ value, head, nullptr };

		if (head != nullptr)
			head->prev = newNode;
		else
			tail = newNode;

		head = newNode;
		Size++;
	}

	void InsertAtRear(const T& value)
	{
		if (tail == nullptr) {
			InsertAtFront(value);
			return;
		}

		Node* newNode = new Node{ value, nullptr, tail };
		tail->next = newNode;
		tail = newNode;
		Size++;
	}

	bool InsertAfter(int Index, const T& value)
	{
		return InsertAfter(GetNode(Index), value);
	}

	// ------------------ DELETION ------------------

	void DeleteFront()
	{
		if (!head) return;
		DeleteNode(head);
	}

	void DeleteRear()
	{
		if (!tail) return;
		DeleteNode(tail);
	}

	bool DeleteAt(int Index)
	{
		return DeleteNode(GetNode(Index)), true;
	}

	//Values are returned by reference to allow modification
	T& At(int Index)
	{
		Node* node = GetNode(Index);
		if (!node) throw out_of_range("Invalid index");
		return node->value;
	}

	const T& At(int Index) const
	{
		const Node* node = GetNode(Index);
		if (!node) throw out_of_range("Invalid index");
		return node->value;
	}

	T& GetFront()
	{
		if (!head) throw out_of_range("List empty");
		return head->value;
	}

	T& GetRear()
	{
		if (!tail) throw out_of_range("List empty");
		return tail->value;
	}

	const T& GetFront() const
	{
		if (!head) throw out_of_range("List empty");
		return head->value;
	}

	const T& GetRear() const
	{
		if (!tail) throw out_of_range("List empty");
		return tail->value;
	}

	int GetSize() const { return Size; }
	bool IsEmpty() const { return Size == 0; }

	void Clear()
	{
		while (head != nullptr)
			DeleteFront();
	}

	//Destructor: When the list goes out of scope, free all allocated memory automatically
	~DoublyLinkedList()
	{
		Clear();
	}

	//Swap method for addresses swapping instead of swapping elements element by element
	void swap(DoublyLinkedList& other)
	{
		using std::swap;
		swap(head, other.head);
		swap(tail, other.tail);
		swap(Size, other.Size);
	}
};
