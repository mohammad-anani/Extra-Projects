#pragma once
#include <wx/wx.h>
#include <wx/notebook.h>
#include "Main.h"
#include "TeacherPanel.h"
#include "StudentPanel.h"
#include "FeedbackPanel.h"

class HomePage : public wxFrame
{
public:

	//Takes Main pointer as parameter,to use the same main across the application
	HomePage(Main* mainData, wxWindow* parent = nullptr)
		: wxFrame(parent, wxID_ANY, "University System - Home Page", wxDefaultPosition, wxSize(800, 600))
	{
		main = mainData;

		//NoteBook is a tabbed interface
		wxNotebook* notebook = new wxNotebook(this, wxID_ANY);

		wxFont tabFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		notebook->SetFont(tabFont);

		// Each tab has a panel associated with it,these methods are implemented in their respective files
		wxPanel* teachersPanel = CreateTeacherPanel(notebook, main);
		wxPanel* studentsPanel = CreateStudentPanel(notebook, main);
		m_feedbacksPanel = CreateFeedbacksPanel(notebook, main);

		// Add pages to notebook (Order is important: 0, 1, 2)
		notebook->AddPage(teachersPanel, "Teachers");
		notebook->AddPage(studentsPanel, "Students");
		notebook->AddPage(m_feedbacksPanel, "Feedbacks");

		// Bind on the page change event to our handler function
		notebook->Bind(wxEVT_NOTEBOOK_PAGE_CHANGED, &HomePage::OnNotebookPageChanged, this);

		Centre();
	}

private:
	Main* main;
	wxPanel* m_feedbacksPanel;

	//Refresh data when tab is opened
	void OnNotebookPageChanged(wxNotebookEvent& event)
	{
		switch (event.GetSelection())
		{
		case 0:
			PopulateTeacherTable(main);
			break;

		case 2:
			PopulateFeedbackRequest(main, m_feedbacksPanel);
			break;
		}
		event.Skip();
	}
};