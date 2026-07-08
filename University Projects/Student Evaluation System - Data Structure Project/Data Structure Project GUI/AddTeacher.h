#pragma once
#include <wx/wx.h>
#include "Teacher.h"
#include <wx/spinctrl.h>
#include "Main.h"

class AddTeacherFrame : public wxDialog
{
public:
	AddTeacherFrame(Main* mainPtr)
		: wxDialog(nullptr, wxID_ANY, "Add New Teacher",
			wxDefaultPosition, wxSize(450, 400),
			wxDEFAULT_FRAME_STYLE^ wxRESIZE_BORDER),
		main(mainPtr)
	{
		wxPanel* panel = new wxPanel(this);

		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont inputFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

		wxStaticText* titleText = new wxStaticText(panel, wxID_ANY, "Add Teacher");
		titleText->SetFont(titleFont);

		wxStaticText* nameLabel = new wxStaticText(panel, wxID_ANY, "Full Name:");
		nameLabel->SetFont(labelFont);
		nameCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		nameCtrl->SetFont(inputFont);

		wxStaticText* ageLabel = new wxStaticText(panel, wxID_ANY, "Age:");
		ageLabel->SetFont(labelFont);
		ageCtrl = new wxSpinCtrl(panel, wxID_ANY, "18", wxDefaultPosition, wxDefaultSize, wxSP_ARROW_KEYS, 18, 120);
		ageCtrl->SetFont(inputFont);

		wxStaticText* emailLabel = new wxStaticText(panel, wxID_ANY, "Email:");
		emailLabel->SetFont(labelFont);
		emailCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		emailCtrl->SetFont(inputFont);

		wxStaticText* salaryLabel = new wxStaticText(panel, wxID_ANY, "Salary:");
		salaryLabel->SetFont(labelFont);
		salaryCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		salaryCtrl->SetFont(inputFont);

		wxButton* addBtn = new wxButton(panel, wxID_ANY, "Add Teacher");
		addBtn->SetFont(buttonFont);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
		mainSizer->Add(titleText, 0, wxALIGN_CENTER | wxTOP | wxBOTTOM, 20);

		wxFlexGridSizer* grid = new wxFlexGridSizer(2, 10, 10);
		grid->Add(nameLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(nameCtrl, 1, wxEXPAND);
		grid->Add(ageLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(ageCtrl, 1, wxEXPAND);
		grid->Add(emailLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(emailCtrl, 1, wxEXPAND);
		grid->Add(salaryLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(salaryCtrl, 1, wxEXPAND);
		grid->AddGrowableCol(1, 1);

		mainSizer->Add(grid, 1, wxALL | wxEXPAND, 20);
		mainSizer->Add(addBtn, 0, wxALIGN_CENTER | wxBOTTOM, 15);

		panel->SetSizer(mainSizer);
		Centre();

		addBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			wxString nameStr = nameCtrl->GetValue();
			wxString emailStr = emailCtrl->GetValue();
			int ageVal = ageCtrl->GetValue();

			double salaryVal = 0.0;
			bool salaryOk = salaryCtrl->GetValue().ToDouble(&salaryVal);

			// simple input validation
			if (nameStr.IsEmpty() || emailStr.IsEmpty()) {
				wxMessageBox("Name and Email cannot be empty.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (ageVal < 18 || ageVal > 120) {
				wxMessageBox("Age must be between 18 and 120.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (!salaryOk || salaryVal < 100.0) {
				wxMessageBox("Salary must be a number greater than 100.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}

			Teacher newTeacher;
			newTeacher.setID(main->IncrementTeacherID());
			newTeacher.setFullName(nameStr.ToStdString());
			newTeacher.setAge(ageVal);
			newTeacher.setEmail(emailStr.ToStdString());
			newTeacher.setSalary(static_cast<float>(salaryVal));

			//add teacher to main data
			if (main->AddTeacher(newTeacher))
			{
				wxMessageBox("Teacher added successfully!", "Success", wxOK | wxICON_INFORMATION);
				this->Close();
			}
			else
			{
				wxMessageBox("Failed to add teacher.", "Error", wxOK | wxICON_ERROR);
			}
			});
	}

private:
	Main* main;
	wxTextCtrl* nameCtrl;
	wxSpinCtrl* ageCtrl;
	wxTextCtrl* emailCtrl;
	wxTextCtrl* salaryCtrl;
};
