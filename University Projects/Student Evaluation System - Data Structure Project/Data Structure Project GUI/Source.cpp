#include <wx/wx.h>
#include "Main.h"
#include "HomePage.h"
using namespace std;

//Frame stands for a window
class LoginFrame : public wxFrame
{
public:
	Main main;

	// Destructor to save data on application close
	~LoginFrame()
	{
		main.SaveData();
	}

	//Title and size of the window
	LoginFrame()
		: wxFrame(nullptr, wxID_ANY, "University System - Admin Login",
			wxDefaultPosition, wxSize(500, 350),
			wxDEFAULT_FRAME_STYLE^ wxRESIZE_BORDER)
	{
		//Panels are like divs in HTML, they help organize the layout
		wxPanel* panel = new wxPanel(this);

		//Setting the fonts we use in this window. (size,family,style,weight)
		wxFont titleFont(20, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont inputFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

		//Labels and input fields
		wxStaticText* titleText = new wxStaticText(panel, wxID_ANY, "Admin Login");
		titleText->SetFont(titleFont);

		wxStaticText* userLabel = new wxStaticText(panel, wxID_ANY, "Username:");
		userLabel->SetFont(labelFont);

		usernameCtrl = new wxTextCtrl(panel, wxID_ANY, "",
			wxDefaultPosition, wxSize(250, 35));
		usernameCtrl->SetFont(inputFont);

		wxStaticText* passLabel = new wxStaticText(panel, wxID_ANY, "Password:");
		passLabel->SetFont(labelFont);

		passwordCtrl = new wxTextCtrl(panel, wxID_ANY, "",
			wxDefaultPosition, wxSize(250, 35),
			wxTE_PASSWORD);
		passwordCtrl->SetFont(inputFont);

		wxButton* loginButton = new wxButton(panel, wxID_ANY, "Login",
			wxDefaultPosition, wxSize(150, 45));
		loginButton->SetFont(buttonFont);

		// Bind the login button onclick event to the OnLogin method
		loginButton->Bind(wxEVT_BUTTON, &LoginFrame::OnLogin, this);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);

		mainSizer->Add(titleText, 0, wxALIGN_CENTER | wxTOP | wxBOTTOM, 20);

		//Grid to organize labels and input fields for login form
		wxFlexGridSizer* grid = new wxFlexGridSizer(2, 20, 20);
		grid->Add(userLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(usernameCtrl, 1, wxEXPAND);
		grid->Add(passLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(passwordCtrl, 1, wxEXPAND);
		grid->AddGrowableCol(1, 1);

		mainSizer->Add(grid, 1, wxALL | wxEXPAND, 25);
		mainSizer->Add(loginButton, 0, wxALIGN_CENTER | wxBOTTOM, 25);

		panel->SetSizer(mainSizer);

		//put the window in the center of the screen
		Centre();
	}

private:
	//made as class members to access in OnLogin
	wxTextCtrl* usernameCtrl;
	wxTextCtrl* passwordCtrl;

	void OnLogin(wxCommandEvent&)
	{
		wxString user = usernameCtrl->GetValue();
		wxString pass = passwordCtrl->GetValue();

		//use the main Login method to verify credentials
		bool logged = main.Login(user.ToStdString(), pass.ToStdString());

		if (logged)
		{
			//open new HomePage window
			HomePage* home = new HomePage(&main);
			home->Show();
		}
		else
		{
			//Message box is a small modal popup window
			wxMessageBox("Invalid username or password.", "Error", wxOK | wxICON_ERROR);
		}
	}
};

//Entry point of the application
class MyApp : public wxApp
{
public:
	bool OnInit() override
	{
		LoginFrame* frame = new LoginFrame();
		frame->Show();
		return true;
	}
};

wxIMPLEMENT_APP(MyApp);