#pragma once
#include <string>
using namespace std;

class Admin
{
private:
	string Username;
	string Password;

public:
	Admin()
	{
		Username = "";
		Password = "";
	}

	Admin(string username, string password)
	{
		Username = username;
		Password = password;
	}

	string getUsername() { return Username; }
	string getPassword() { return Password; }

	void setUsername(string username) { Username = username; }
	void setPassword(string password) { Password = password; }
};
