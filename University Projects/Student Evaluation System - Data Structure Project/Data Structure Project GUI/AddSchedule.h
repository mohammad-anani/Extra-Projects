#pragma once
#include <wx/wx.h>
#include "Main.h"
#include "Schedule.h"
#include <wx/combobox.h>

class AddScheduleFrame : public wxDialog
{
public:
	AddScheduleFrame(wxWindow* parent, Main* main, int teacherID)
		: wxDialog(parent, wxID_ANY, "Add New Schedule",
			wxDefaultPosition, wxSize(450, 350),
			wxDEFAULT_FRAME_STYLE^ wxRESIZE_BORDER),
		main(main)
	{
		wxPanel* panel = new wxPanel(this);

		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont inputFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

		wxStaticText* titleText = new wxStaticText(panel, wxID_ANY, "Add New Schedule");
		titleText->SetFont(titleFont);

		wxStaticText* dayLabel = new wxStaticText(panel, wxID_ANY, "Day:");
		dayLabel->SetFont(labelFont);
		wxArrayString days;
		days.Add("Monday"); days.Add("Tuesday"); days.Add("Wednesday");
		days.Add("Thursday"); days.Add("Friday"); days.Add("Saturday"); days.Add("Sunday");
		dayCtrl = new wxComboBox(panel, wxID_ANY, wxEmptyString, wxDefaultPosition, wxDefaultSize, days, wxCB_DROPDOWN | wxCB_READONLY);
		dayCtrl->SetFont(inputFont);

		wxStaticText* fromLabel = new wxStaticText(panel, wxID_ANY, "Start Time:");
		fromLabel->SetFont(labelFont);
		fromCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		fromCtrl->SetFont(inputFont);

		wxStaticText* toLabel = new wxStaticText(panel, wxID_ANY, "End Time:");
		toLabel->SetFont(labelFont);
		toCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		toCtrl->SetFont(inputFont);

		wxStaticText* subjectLabel = new wxStaticText(panel, wxID_ANY, "Subject:");
		subjectLabel->SetFont(labelFont);
		subjectCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		subjectCtrl->SetFont(inputFont);

		wxButton* addBtn = new wxButton(panel, wxID_ANY, "Add Schedule");
		addBtn->SetFont(buttonFont);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
		mainSizer->Add(titleText, 0, wxALIGN_CENTER | wxTOP | wxBOTTOM, 20);

		wxFlexGridSizer* grid = new wxFlexGridSizer(2, 10, 10);
		grid->Add(dayLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(dayCtrl, 1, wxEXPAND);
		grid->Add(fromLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(fromCtrl, 1, wxEXPAND);
		grid->Add(toLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(toCtrl, 1, wxEXPAND);
		grid->Add(subjectLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(subjectCtrl, 1, wxEXPAND);
		grid->AddGrowableCol(1, 1);

		mainSizer->Add(grid, 1, wxALL | wxEXPAND, 20);
		mainSizer->Add(addBtn, 0, wxALIGN_CENTER | wxBOTTOM, 15);

		panel->SetSizer(mainSizer);
		Centre();

		addBtn->Bind(wxEVT_BUTTON, [this, teacherID, main](wxCommandEvent&) {
			wxString dayStr = dayCtrl->GetValue();
			wxString fromStr = fromCtrl->GetValue();
			wxString toStr = toCtrl->GetValue();
			wxString subjectStr = subjectCtrl->GetValue();

			// simple validation
			if (dayStr.IsEmpty() || fromStr.IsEmpty() || toStr.IsEmpty() || subjectStr.IsEmpty()) {
				wxMessageBox("All fields must be filled out.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (fromStr.Length() < 4 || toStr.Length() < 4) {
				wxMessageBox("Please enter valid time strings (e.g., HH:MM).", "Input Error", wxOK | wxICON_ERROR);
				return;
			}

			Schedule newSchedule;

			newSchedule.setID(main->IncrementScheduleID());
			newSchedule.setWeekDay(dayStr.ToStdString());
			newSchedule.setFromTime(fromStr.ToStdString());
			newSchedule.setToTime(toStr.ToStdString());
			newSchedule.setSubject(subjectStr.ToStdString());

			// Add the new schedule to the teacher's list
			main->AddSchedule(teacherID, newSchedule);

			wxMessageBox("Schedule added successfully!", "Success", wxOK | wxICON_INFORMATION);
			this->EndModal(wxID_OK);
			});
	}

private:
	Main* main;
	wxComboBox* dayCtrl;
	wxTextCtrl* fromCtrl;
	wxTextCtrl* toCtrl;
	wxTextCtrl* subjectCtrl;
};