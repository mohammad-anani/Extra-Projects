#pragma once
#include <wx/wx.h>
#include <wx/scrolwin.h>
#include "Main.h"
#include "RequestFeedback.h"
#include <string>
#include "Student.h"

using namespace std;

//Same Explanation as Teacher Info

class StudentInfoFrame : public wxFrame
{
public:
	StudentInfoFrame(wxWindow* parent, Main* main, Student* student)
		: wxFrame(parent, wxID_ANY, "Student Info", wxDefaultPosition, wxSize(400, 400)),
		m_student(student), m_main(main)
	{
		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD); // For button style

		wxScrolled<wxPanel>* scrollPanel = new wxScrolled<wxPanel>(this, wxID_ANY);

		scrollPanel->SetBackgroundColour(wxColour(248, 248, 255));

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);

		wxPanel* cardPanel = new wxPanel(scrollPanel);
		cardPanel->SetBackgroundColour(wxColour(255, 255, 255));
		wxBoxSizer* cardSizer = new wxBoxSizer(wxVERTICAL);

		wxStaticText* titleText = new wxStaticText(cardPanel, wxID_ANY, "Student Information");
		titleText->SetFont(titleFont);
		cardSizer->Add(titleText, 0, wxALIGN_CENTER | wxBOTTOM, 15);

		auto AddDetailLabel = [&](const string& label, const string& value) {
			string text = label + value;
			wxStaticText* labelCtrl = new wxStaticText(cardPanel, wxID_ANY, text);
			labelCtrl->SetFont(labelFont);
			cardSizer->Add(labelCtrl, 0, wxLEFT | wxRIGHT | wxBOTTOM, 8);
			};

		AddDetailLabel("ID: ", to_string(m_student->getID()));
		AddDetailLabel("Name: ", m_student->getFullName());
		AddDetailLabel("Age: ", to_string(m_student->getAge()));
		AddDetailLabel("Major: ", m_student->getMajor());
		AddDetailLabel("Year: ", to_string(m_student->getYear()));

		cardPanel->SetSizer(cardSizer);
		mainSizer->Add(cardPanel, 0, wxEXPAND | wxALL, 15);

		wxButton* btnRequestFeedback = new wxButton(scrollPanel, wxID_ANY, "Request Feedback");
		btnRequestFeedback->SetFont(buttonFont); // Apply bold font for prominence
		mainSizer->Add(btnRequestFeedback, 0, wxALL | wxALIGN_CENTER, 20); // Added to scrollPanel's sizer

		//Open request feedback window
		btnRequestFeedback->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			RequestFeedbackFrame* frame = new RequestFeedbackFrame(this, m_main);
			frame->ShowModal();
			frame->Destroy();
			});

		scrollPanel->SetSizer(mainSizer);
		scrollPanel->SetScrollbars(20, 20, 50, 50);
		scrollPanel->FitInside();

		wxBoxSizer* frameSizer = new wxBoxSizer(wxVERTICAL);
		frameSizer->Add(scrollPanel, 1, wxEXPAND);
		SetSizer(frameSizer);

		Layout();
		Centre();
	}

private:
	Student* m_student;
	Main* m_main;
};