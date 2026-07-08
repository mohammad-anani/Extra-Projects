#include <iostream>
using namespace std;
#include "Main.h"

//This is a simple test main function to demonstrate accessing data
//this will not run because the app type is set to DLL
int main()
{
	Main app;

	cout << app.AppData.Teachers.At(0).getFeedbacks().GetFront().getRate();
}