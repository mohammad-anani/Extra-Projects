#pragma once
#include <wx/wx.h>
#include "Student.h"
#include <wx/spinctrl.h>
#include "Main.h"

class AddStudentFrame : public wxDialog
{
public:
	AddStudentFrame(Main* mainPtr)
		: wxDialog(nullptr, wxID_ANY, "Add New Student",
			wxDefaultPosition, wxSize(450, 450),
			wxDEFAULT_FRAME_STYLE^ wxRESIZE_BORDER),
		main(mainPtr)
	{
		wxPanel* panel = new wxPanel(this);

		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont inputFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

		wxStaticText* titleText = new wxStaticText(panel, wxID_ANY, "Add Student");
		titleText->SetFont(titleFont);

		wxStaticText* nameLabel = new wxStaticText(panel, wxID_ANY, "Full Name:");
		nameLabel->SetFont(labelFont);
		nameCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		nameCtrl->SetFont(inputFont);

		wxStaticText* ageLabel = new wxStaticText(panel, wxID_ANY, "Age:");
		ageLabel->SetFont(labelFont);
		// Assuming students are generally 16-30
		ageCtrl = new wxSpinCtrl(panel, wxID_ANY, "18", wxDefaultPosition, wxDefaultSize, wxSP_ARROW_KEYS, 16, 30);
		ageCtrl->SetFont(inputFont);

		wxStaticText* majorLabel = new wxStaticText(panel, wxID_ANY, "Major:");
		majorLabel->SetFont(labelFont);
		majorCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		majorCtrl->SetFont(inputFont);

		wxStaticText* yearLabel = new wxStaticText(panel, wxID_ANY, "Academic Year:");
		yearLabel->SetFont(labelFont);
		yearCtrl = new wxSpinCtrl(panel, wxID_ANY, "1", wxDefaultPosition, wxDefaultSize, wxSP_ARROW_KEYS, 1, 5);
		yearCtrl->SetFont(inputFont);

		wxButton* addBtn = new wxButton(panel, wxID_ANY, "Add Student");
		addBtn->SetFont(buttonFont);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
		mainSizer->Add(titleText, 0, wxALIGN_CENTER | wxTOP | wxBOTTOM, 20);

		wxFlexGridSizer* grid = new wxFlexGridSizer(2, 10, 10);
		grid->Add(nameLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(nameCtrl, 1, wxEXPAND);
		grid->Add(ageLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(ageCtrl, 1, wxEXPAND);
		grid->Add(majorLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(majorCtrl, 1, wxEXPAND);
		grid->Add(yearLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(yearCtrl, 1, wxEXPAND);
		grid->AddGrowableCol(1, 1);

		mainSizer->Add(grid, 1, wxALL | wxEXPAND, 20);
		mainSizer->Add(addBtn, 0, wxALIGN_CENTER | wxBOTTOM, 15);

		panel->SetSizer(mainSizer);
		Centre();

		addBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			wxString nameStr = nameCtrl->GetValue();
			wxString majorStr = majorCtrl->GetValue();
			int ageVal = ageCtrl->GetValue();
			int yearVal = yearCtrl->GetValue();

			// Validate
			if (nameStr.IsEmpty() || majorStr.IsEmpty()) {
				wxMessageBox("Full Name and Major cannot be empty.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (ageVal < 16 || ageVal > 30) {
				wxMessageBox("Age must be between 16 and 30.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (yearVal < 1 || yearVal > 5) {
				wxMessageBox("Year must be between 1 and 5.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}

			Student newStudent;
			newStudent.setID(main->IncrementStudentID());
			newStudent.setFullName(nameStr.ToStdString());
			newStudent.setAge(ageVal);
			newStudent.setMajor(majorStr.ToStdString());
			newStudent.setYear(yearVal);

			if (main->AddStudent(newStudent))
			{
				wxMessageBox("Student added successfully!", "Success", wxOK | wxICON_INFORMATION);
				this->Close();
			}
			else
			{
				wxMessageBox("Failed to add student.", "Error", wxOK | wxICON_ERROR);
			}
			});
	}

private:
	Main* main;
	wxTextCtrl* nameCtrl;
	wxSpinCtrl* ageCtrl;
	wxTextCtrl* majorCtrl;
	wxSpinCtrl* yearCtrl;
};