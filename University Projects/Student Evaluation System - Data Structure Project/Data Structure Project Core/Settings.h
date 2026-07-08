#pragma once
#include <string>
using std::string;

//Main configuration of database connection. Values are given in Settings.cpp
class Settings
{
public:
	static const string PASSWORD;
	static const string USER;
	static const string DB_NAME;
	static const string HOST;
	static const int PORT;
};
