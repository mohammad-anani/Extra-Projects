#pragma once
#include <fstream>
#include <string>
#include "Admin.h"
using namespace std;

class AdminData {
public:

	//simple decryption method that moves back 5 chars in the ascii table (current password is 2006 which translates to 755; )
	static string DecryptPassword(const string encrypted) {
		string decrypted;
		for (char c : encrypted) {
			decrypted += c - 5;
		}
		return decrypted;
	}

	//Load admin data from admin.txt file with format: username####encryptedPassword
	static Admin Load() {
		fstream file("admin.txt", ios::in);
		string line;
		Admin admin;

		if (file.is_open()) {
			getline(file, line);
			file.close();

			int delimPos = line.find("####");

			string username = line.substr(0, delimPos);
			string encryptedPassword = line.substr(delimPos + 4);

			string password = DecryptPassword(encryptedPassword);

			admin.setUsername(username);
			admin.setPassword(password);
		}

		file.close();

		return admin;
	}
};
