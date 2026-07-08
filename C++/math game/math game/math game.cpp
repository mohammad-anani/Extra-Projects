#include <iostream>
#include <cstdlib>
using namespace std;

enum enlevel { easy = 1, med = 2, hard = 3, mix = 4 };
enum entype { add = 5, sub = 6, mul = 7, div = 8 };


short randomnumber(short from, short to)
{
	return rand() % (to - from + 1) + from;
}

short readnumberofquestions()
{
	short numberofquestions;
	do
	{
		cout << "Enter number of questions from 1 to 10\n";
		cin >> numberofquestions;
	} while (numberofquestions < 0 || numberofquestions>10);
	return numberofquestions;
}

short readlevel()
{
	short levelnum;
	do
	{
		cout << "Enter level: 1-easy  2-medium  3-hard  4-mix";
		cin >> levelnum;
	} while (levelnum < 0 || levelnum>4);
	return levelnum;
}

short readtype()
{
	short typenum;
	do
	{
		cout << "Enter level: 1-add  2-sub  3-mul  4-div  5-mix";
		cin >> typenum;
	} while (typenum < 0 || typenum>5);
	return typenum;
}


void generatenumbers(short& number1,short& number2,enlevel level)
{
	switch (level)
	{
	case enlevel::easy:
		number1 = randomnumber(1, 10);
		number2 = randomnumber(1, 10);
		break;
	case enlevel::med:
		number1 = randomnumber(11, 100);
		number2 = randomnumber(1, 10);
		break;
	case enlevel::hard:
		number1 = randomnumber(11, 100);
		number2 = randomnumber(11, 100);
		break;
	}
}


int main()
{
	srand((unsigned)time(NULL));
	readnumberofquestions();
	readlevel();
	readtype();
}
