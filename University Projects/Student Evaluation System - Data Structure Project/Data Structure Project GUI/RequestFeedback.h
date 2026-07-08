#pragma once
#include <wx/wx.h>
#include <wx/spinctrl.h>
#include "Main.h"
#include "Feedback.h"
#include <string>

class RequestFeedbackFrame : public wxDialog
{
public:
	RequestFeedbackFrame(wxWindow* parent, Main* mainPtr)
		: wxDialog(parent, wxID_ANY, "Request Feedback",
			wxDefaultPosition, wxSize(450, 480),
			wxDEFAULT_FRAME_STYLE^ wxRESIZE_BORDER),
		m_main(mainPtr)
	{
		wxPanel* panel = new wxPanel(this);

		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont inputFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont smallButtonFont(12, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL); // Smaller font for Undo/Redo

		wxStaticText* titleText = new wxStaticText(panel, wxID_ANY, "Submit Feedback");
		titleText->SetFont(titleFont);

		wxStaticText* teacherIdLabel = new wxStaticText(panel, wxID_ANY, "Teacher ID:");
		teacherIdLabel->SetFont(labelFont);
		teacherIdCtrl = new wxTextCtrl(panel, wxID_ANY, "");
		teacherIdCtrl->SetFont(inputFont);

		wxStaticText* ratingLabel = new wxStaticText(panel, wxID_ANY, "Rating (1.0 to 5.0):");
		ratingLabel->SetFont(labelFont);
		ratingCtrl = new wxSpinCtrlDouble(panel, wxID_ANY, "3.0", wxDefaultPosition, wxDefaultSize, wxSP_ARROW_KEYS, 1.0, 5.0, 3.0, 0.1);
		ratingCtrl->SetDigits(1);
		ratingCtrl->SetFont(inputFont);

		wxStaticText* notesLabel = new wxStaticText(panel, wxID_ANY, "Notes:");
		notesLabel->SetFont(labelFont);
		notesCtrl = new wxTextCtrl(panel, wxID_ANY, "", wxDefaultPosition, wxSize(-1, 80), wxTE_MULTILINE);
		notesCtrl->SetFont(inputFont);

		wxButton* submitBtn = new wxButton(panel, wxID_ANY, "Submit Feedback");
		submitBtn->SetFont(buttonFont);

		wxButton* undoBtn = new wxButton(panel, wxID_ANY, "Undo");
		undoBtn->SetFont(smallButtonFont);
		wxButton* redoBtn = new wxButton(panel, wxID_ANY, "Redo");
		redoBtn->SetFont(smallButtonFont);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);

		mainSizer->Add(titleText, 0, wxALIGN_CENTER | wxTOP, 20);

		wxFlexGridSizer* grid = new wxFlexGridSizer(2, 10, 10);
		grid->Add(teacherIdLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(teacherIdCtrl, 1, wxEXPAND);
		grid->Add(ratingLabel, 0, wxALIGN_CENTER_VERTICAL);
		grid->Add(ratingCtrl, 1, wxEXPAND);
		grid->AddGrowableCol(1, 1);
		mainSizer->Add(grid, 0, wxALL | wxEXPAND, 15);

		mainSizer->Add(notesLabel, 0, wxLEFT | wxTOP, 15);

		mainSizer->Add(notesCtrl, 1, wxEXPAND | wxLEFT | wxRIGHT, 15);

		wxBoxSizer* buttonSizer = new wxBoxSizer(wxHORIZONTAL);
		buttonSizer->Add(undoBtn, 0, wxRIGHT, 5);
		buttonSizer->Add(redoBtn, 0, wxLEFT, 5);
		mainSizer->Add(buttonSizer, 0, wxALIGN_CENTER | wxBOTTOM | wxTOP, 10); // Smaller margin

		mainSizer->Add(submitBtn, 0, wxALIGN_CENTER | wxBOTTOM, 15);

		panel->SetSizer(mainSizer);
		mainSizer->Fit(this);
		Centre();

		//On each text change in notesCtrl, call Main::ChangeText to track history and push to Undo stack
		notesCtrl->Bind(wxEVT_TEXT, &RequestFeedbackFrame::OnTextChange, this);

		// on Undo, unbind the text input to change the text as we wish then rebind it with new value
		undoBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			if (m_main) {
				notesCtrl->Unbind(wxEVT_TEXT, &RequestFeedbackFrame::OnTextChange, this);

				std::string undoneText = m_main->Undo();
				notesCtrl->SetValue(undoneText);

				notesCtrl->Bind(wxEVT_TEXT, &RequestFeedbackFrame::OnTextChange, this);
			}
			});

		//same for Redo
		redoBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			if (m_main) {
				notesCtrl->Unbind(wxEVT_TEXT, &RequestFeedbackFrame::OnTextChange, this);

				std::string redoneText = m_main->Redo();
				notesCtrl->SetValue(redoneText);

				notesCtrl->Bind(wxEVT_TEXT, &RequestFeedbackFrame::OnTextChange, this);
			}
			});

		submitBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			float rating = static_cast<float>(ratingCtrl->GetValue());
			wxString notesStr = notesCtrl->GetValue();
			wxString teacherIdStr = teacherIdCtrl->GetValue();

			long teacherIDValue = 0;

			//simple input validation
			if (teacherIdStr.IsEmpty()) {
				wxMessageBox("Teacher ID cannot be empty.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			bool conversionSuccess = teacherIdStr.ToLong(&teacherIDValue);
			if (!conversionSuccess || teacherIDValue <= 0) {
				wxMessageBox("Teacher ID must be a valid positive number.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}
			if (notesStr.IsEmpty()) {
				wxMessageBox("Please add some notes for your feedback.", "Input Error", wxOK | wxICON_ERROR);
				return;
			}

			int teacherID = static_cast<int>(teacherIDValue);

			Feedback f(teacherID, rating, notesStr.ToStdString(), false);
			m_main->RequestFeedback(f);

			wxMessageBox("Feedback submitted successfully for review!", "Success", wxOK | wxICON_INFORMATION);
			this->Close();
			});
	}

private:
	Main* m_main;
	wxTextCtrl* teacherIdCtrl;
	wxSpinCtrlDouble* ratingCtrl;
	wxTextCtrl* notesCtrl;

	void OnTextChange(wxCommandEvent& event) {
		if (m_main) {
			wxString currentText = notesCtrl->GetValue();
			m_main->ChangeText(currentText.ToStdString());
		}
	}
};