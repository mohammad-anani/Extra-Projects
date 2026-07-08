#include <iostream>
#include <vector>
#include <string>
#include <fstream>
#include <iomanip>
#include <cmath>
using namespace std;

struct stclient
{
	string accountnumber;
	int pincode;
	string name;
	int phonenumber;
	int balance;
};

stclient currentclient;
int currentposition;

enum enchoice
{
	quickwithdraw = 1,
	withdraw = 2,
	deposit = 3,
	check = 4
};

enchoice readchoice()
{
	int choicenumber;

	do
	{
		cout << "Choose what you want to do(1 to 5) : ";
		cin >> choicenumber;
	} while (choicenumber < 1 || choicenumber > 5);
	return enchoice(choicenumber);
}

int readquickwithdrawchoice()
{
	int choicenumber;

	do
	{
		cout << "Choose what you want to do(1 to 9) : ";
		cin >> choicenumber;
	} while (choicenumber < 1 || choicenumber > 9);
	return choicenumber;
}

stclient convertlinetoclientstruct(string line, string separator)
{
	stclient client;
	client.accountnumber = line.substr(0, line.find(separator));
	line.erase(0, line.find(separator) + separator.length());
	client.pincode = stoi(line.substr(0, line.find(separator)));
	line.erase(0, line.find(separator) + separator.length());
	client.name = line.substr(0, line.find(separator));
	line.erase(0, line.find(separator) + separator.length());
	client.phonenumber = stoi(line.substr(0, line.find(separator)));
	line.erase(0, line.find(separator) + separator.length());
	client.balance = stoi(line.substr(0, line.find(separator)));
	line.erase(0, line.find(separator));
	return client;
}

int findaccountinvector(string accountnumber, int pincode, vector <stclient> clients)
{
	int counter = 0;
	for (stclient& client : clients)
	{
		if (accountnumber == client.accountnumber && pincode == client.pincode)
			return counter;
		counter++;
	}
	return -1;
}

vector<stclient>filetovector()
{
	fstream file;
	string line = "";
	vector<stclient> clients;
	file.open("clients2.txt", ios::in);
	if (file.is_open())
	{
		while (getline(file, line))
		{
			clients.push_back(convertlinetoclientstruct(line, "#//#"));
		}
		file.close();
		return clients;
	}
	return clients;
}

string convertclientstructtoline(stclient client, string delimiter)
{
	string line = "";
	line = line + client.accountnumber + delimiter +
		to_string(client.pincode) + delimiter +
		client.name + delimiter +
		to_string(client.phonenumber) + delimiter +
		to_string(client.balance);
	return line;
}

void vectortofile(vector<stclient> clients)
{
	fstream file;
	file.open("clients2.txt", ios::out);
	if (file.is_open())
	{
		for (stclient& client : clients)
			file << convertclientstructtoline(client, "#//#") << endl;
	}
}

bool confirmtransaction()
{
	cout << "Are you sure you want to perform transaction ? y/n : ";
	char letter;
	cin >> letter;
	if (letter == 'y')
		return 1;
	else
		return 0;
}

void reset()
{
	system("cls");
}

void pressreturn()
{
	cout << "\nPress any key to return to main menu...";
	system("pause>0");
}

int readamount(string message)
{
	int amount = 0;
	do
	{
		cout << "Enter the amount you want to " << message << " : ";
		cin >> amount;
	} while (amount <= 0);
	return amount;
}

int performingtransaction(int balance, int amount, int posorneg)
{
	return balance + (amount * posorneg);
}

void loginscreen()
{
	cout << "--------------------------" << endl;
	cout << "       Login screen" << endl;
	cout << "--------------------------" << endl;
}

void login()
{
	string accountnumber = "";
	int pincode = 0;
	bool notfound = 0;
	int position = 0;
	vector<stclient>clients = filetovector();
	do
	{
		reset();
		loginscreen();
		if (notfound)
		{
			cout << "Invalid account number/pincode.Please try again\n";
		}
		cout << "Enter account number : ";
		cin >> accountnumber;
		cout << "Enter pincode : ";
		cin >> pincode;
		position = findaccountinvector(accountnumber, pincode, clients);
		notfound = (position == -1);
	} while (notfound);
	currentclient = clients[position];
	currentposition = position;
}

void atmmenu()
{
	cout << "======================================" << endl;
	cout << "Welcome back dear " << currentclient.name << endl;
	cout << "======================================" << endl;
	cout << "            ATM main menu" << endl;
	cout << "======================================" << endl;
	cout << "           [1]Quick withdraw" << endl;
	cout << "           [2]Normal withdraw" << endl;
	cout << "           [3]Deposit" << endl;
	cout << "           [4]Check balance" << endl;
	cout << "           [5]Logout" << endl;
	cout << "======================================" << endl;
}

void depositamount()
{
	cout << "======================" << endl;
	cout << "    Deposit  screen" << endl;
	cout << "======================" << endl;
	int amount = readamount("deposit");
	if (confirmtransaction())
	{
		currentclient.balance = performingtransaction(currentclient.balance, amount, 1);
		vector<stclient>clients = filetovector();
		clients[currentposition] = currentclient;
		vectortofile(clients);
		cout << "\nTransacation done successfully.your new balance is : " << currentclient.balance << endl;
	}
}

void withdrawamount()
{
	cout << "======================" << endl;
	cout << "    Withdraw  screen" << endl;
	cout << "======================" << endl;
	bool invalid = 0;
	int amount = 0;
	do
	{
		do
		{
			amount = readamount("Withdraw as multiple of 5's");
		} while (amount % 5 != 0);
		invalid = (amount > currentclient.balance);
		if (invalid)
		{
			cout << "\nAmount exceeds balance!Please try again\n";
		}
	} while (invalid);
	if (confirmtransaction())
	{
		currentclient.balance = performingtransaction(currentclient.balance, amount, -1);
		vector<stclient>clients = filetovector();
		clients[currentposition] = currentclient;
		vectortofile(clients);
		cout << "\nTransacation done successfully.your new balance is : " << currentclient.balance << endl;
	}
}

void  checkbalance()
{
	cout << "======================" << endl;
	cout << " Check balance screen" << endl;
	cout << "======================" << endl;
	cout << "Your balance is : " << currentclient.balance << endl;
}

void quickwithdrawamount()
{
	cout << "========================" << endl;
	cout << "  Quick withdraw screen" << endl;
	cout << "========================" << endl;
	cout << "    [1]20      [2]50\n    [3]100      [4]200\n    [5]400     [6]600\n    [7]800     [8]1000\n    [9]go back\n";
	cout << "========================" << endl;
	cout << "Your balance is : " << currentclient.balance << endl;
	int choice = readquickwithdrawchoice();
	if (choice < 9)
	{
		switch (choice)
		{
		case 1:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 20, -1);
			break;
		case 2:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 50, -1);
			break;
		case 3:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 100, -1);
			break;
		case 4:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 200, -1);
			break;
		case 5:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 400, -1);
			break;
		case 6:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 600, -1);
			break;
		case 7:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 800, -1);
			break;
		case 8:
			if (confirmtransaction())
				currentclient.balance = performingtransaction(currentclient.balance, 1000, -1);
			break;
		}
		vector<stclient>clients = filetovector();
		clients[currentposition] = currentclient;
		vectortofile(clients);
		cout << "\nTransacation done successfully.your new balance is : " << currentclient.balance << endl;
	}
}

void atmscreen()
{
	atmmenu();
	enchoice choice = readchoice();
	switch (choice)
	{
	case enchoice::quickwithdraw:
		reset();
		quickwithdrawamount();
		pressreturn();
		reset();
		atmscreen();
		break;
	case enchoice::withdraw:
		reset();
		withdrawamount();
		pressreturn();
		reset();
		atmscreen();
		break;
	case enchoice::deposit:
		reset();
		depositamount();
		pressreturn();
		reset();
		atmscreen();
		break;
	case enchoice::check:
		reset();
		checkbalance();
		pressreturn();
		reset();
		atmscreen();
		break;
	}
}

void atm()
{
	login();
	reset();
	atmscreen();
	reset();
	atm();
}

int main()
{
	atm();
}