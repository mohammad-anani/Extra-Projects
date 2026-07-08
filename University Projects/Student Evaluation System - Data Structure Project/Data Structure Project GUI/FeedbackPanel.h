#pragma once
#include <wx/wx.h>
#include "Main.h"
#include "Teacher.h"
#include <string>
#include <wx/dataview.h>

using namespace std;

wxStaticText* g_feedbackDetails;
wxStaticText* g_noRequestsText;
wxButton* g_approveBtn;
wxButton* g_rejectBtn;

// Update the Panel Content
void PopulateFeedbackRequest(Main* main, wxPanel* panel)
{
	//Fetch the top of the queue
	Feedback currentFeedback = main->GetCurrentFeedbackRequest();

	// Check if a request exists (assuming Rate -1 means no request)
	bool requestExists = (currentFeedback.getRate() != -1);

	// Default teacher details
	string teacherName = "N/A (Teacher Not Found)";

	if (requestExists)
	{
		int teacherID = currentFeedback.getTeacherID();

		// 1. Find and retrieve Teacher data
		int teacherIndex = main->FindTeacherIndexByID(teacherID);

		if (teacherIndex != -1)
		{
			Teacher& teacher = main->GetTeachers().At(teacherIndex);
			teacherName = teacher.getFullName();
		}

		// 2. Format the details string, now including the Teacher's Name
		string details =
			"Teacher ID: " + to_string(teacherID) + "\n" +
			"Teacher Name: " + teacherName + "\n\n" +
			"Rating: " + to_string(currentFeedback.getRate()) + "\n\n" +
			"Notes: \n" + currentFeedback.getNotes();

		// 3. Show details, hide "No Requests" message
		g_feedbackDetails->SetLabel(details);
		g_feedbackDetails->Show(true);
		g_noRequestsText->Show(false);

		// 4. Show action buttons
		g_approveBtn->Show(true);
		g_rejectBtn->Show(true);
	}
	else
	{
		// 1. Hide details, show "No Requests" message
		g_feedbackDetails->SetLabel("");
		g_feedbackDetails->Show(false);
		g_noRequestsText->Show(true);

		// 2. Hide action buttons
		g_approveBtn->Show(false);
		g_rejectBtn->Show(false);
	}

	// Refresh the layout after showing/hiding controls
	panel->Layout();
}

wxPanel* CreateFeedbacksPanel(wxWindow* parent, Main* main)
{
	wxPanel* panel = new wxPanel(parent, wxID_ANY);
	wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);

	wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
	wxFont detailFont(12, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
	wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

	wxStaticText* title = new wxStaticText(panel, wxID_ANY, "Feedback Review Queue");
	title->SetFont(titleFont);
	mainSizer->Add(title, 0, wxALIGN_CENTER | wxALL, 15);

	wxStaticBox* box = new wxStaticBox(panel, wxID_ANY, "Current Request");
	wxStaticBoxSizer* boxSizer = new wxStaticBoxSizer(box, wxVERTICAL);

	// Placeholder for "No Requests" message
	g_noRequestsText = new wxStaticText(panel, wxID_ANY,
		"Queue is empty. No feedback requests pending review.");
	g_noRequestsText->SetFont(detailFont);

	g_feedbackDetails = new wxStaticText(panel, wxID_ANY, "");
	g_feedbackDetails->SetFont(detailFont);

	boxSizer->Add(g_noRequestsText, 0, wxALL | wxALIGN_CENTER, 10);
	boxSizer->Add(g_feedbackDetails, 1, wxEXPAND | wxALL, 10);

	mainSizer->Add(boxSizer, 1, wxEXPAND | wxALL, 10);

	wxBoxSizer* buttonSizer = new wxBoxSizer(wxHORIZONTAL);

	g_approveBtn = new wxButton(panel, wxID_ANY, "Approve");
	g_approveBtn->SetFont(buttonFont);
	g_rejectBtn = new wxButton(panel, wxID_ANY, "Reject");
	g_rejectBtn->SetFont(buttonFont);

	buttonSizer->Add(g_approveBtn, 0, wxALL, 15);
	buttonSizer->Add(g_rejectBtn, 0, wxALL, 15);

	mainSizer->Add(buttonSizer, 0, wxALIGN_CENTER);

	panel->SetSizer(mainSizer);

	//Approving will add to data,rejecting will remove it
	//Both ways fetch next feedback if any
	g_approveBtn->Bind(wxEVT_BUTTON, [panel, main](wxCommandEvent&) {
		main->ApproveFeedback();
		wxMessageBox("Feedback Approved! Next request loaded.", "Action Success", wxOK | wxICON_INFORMATION);
		PopulateFeedbackRequest(main, panel);
		});

	g_rejectBtn->Bind(wxEVT_BUTTON, [panel, main](wxCommandEvent&) {
		main->RejectFeedback();
		wxMessageBox("Feedback Rejected! Next request loaded.", "Action Success", wxOK | wxICON_INFORMATION);
		PopulateFeedbackRequest(main, panel);
		});

	// --- Initial Load ---
	PopulateFeedbackRequest(main, panel);

	return panel;
}