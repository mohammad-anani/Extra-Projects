#pragma once

#include <wx/wx.h>
#include <wx/dataview.h>
#include <string>
#include "Student.h"
#include "Main.h"
#include "StudentInfo.h"
#include "AddStudent.h"

using namespace std;

static wxDataViewListStore* stdstore;

// Function to populate the student table
void PopulateStudentTable(Main* main)
{
	// Clear existing items
	stdstore->DeleteAllItems();

	//loop through students and add to the table
	for (int i = 0; i < main->GetStudents().GetSize(); i++)
	{
		Student& s = main->GetStudents().At(i);

		wxVector<wxVariant> row;
		row.push_back(wxVariant(to_string(s.getID())));
		row.push_back(wxVariant(s.getFullName()));
		row.push_back(wxVariant(to_string(s.getAge())));
		row.push_back(wxVariant(s.getMajor()));
		row.push_back(wxVariant(to_string(s.getYear())));

		stdstore->AppendItem(row);
	}
}

// Main function to create and configure the Student Panel
wxPanel* CreateStudentPanel(wxWindow* parent, Main* main)
{
	wxPanel* panel = new wxPanel(parent, wxID_ANY);

	//Buttons
	wxButton* sortByIdBtn = new wxButton(panel, wxID_ANY, "Sort by ID");
	wxButton* sortByNameBtn = new wxButton(panel, wxID_ANY, "Sort by Name");
	wxButton* addStudentBtn = new wxButton(panel, wxID_ANY, "Add Student"); // Changed button

	//Table creation
	wxDataViewCtrl* table = new wxDataViewCtrl(panel, wxID_ANY, wxDefaultPosition, wxSize(700, 400));
	stdstore = new wxDataViewListStore();

	// Table columns
	table->AppendTextColumn("ID", 0, wxDATAVIEW_CELL_INERT, 100, wxALIGN_LEFT);
	table->AppendTextColumn("Name", 1, wxDATAVIEW_CELL_INERT, 200, wxALIGN_LEFT);
	table->AppendTextColumn("Age", 2, wxDATAVIEW_CELL_INERT, 100, wxALIGN_LEFT);
	table->AppendTextColumn("Major", 3, wxDATAVIEW_CELL_INERT, 150, wxALIGN_LEFT);
	table->AppendTextColumn("Year", 4, wxDATAVIEW_CELL_INERT, 100, wxALIGN_LEFT);

	// On row double-click, open StudentInfoFrame
	table->Bind(wxEVT_DATAVIEW_ITEM_ACTIVATED, [table, main](wxDataViewEvent& event) {
		wxDataViewItem item = event.GetItem();
		if (!item.IsOk()) return;

		//get the index of row then fetch the student from main at that index
		unsigned int row = stdstore->GetRow(item);
		Student& selectedStudent = main->GetStudents().At(row);

		StudentInfoFrame* infoFrame = new StudentInfoFrame(table->GetParent(), main, &selectedStudent);
		infoFrame->Show();
		});

	table->AssociateModel(stdstore);
	PopulateStudentTable(main);

	wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
	wxBoxSizer* buttonSizer = new wxBoxSizer(wxHORIZONTAL);

	buttonSizer->Add(sortByIdBtn, 0, wxALL, 5);
	buttonSizer->Add(sortByNameBtn, 0, wxALL, 5);
	buttonSizer->Add(addStudentBtn, 0, wxALL, 5);

	mainSizer->Add(buttonSizer, 0, wxALIGN_LEFT);
	mainSizer->Add(table, 1, wxEXPAND | wxALL, 5);

	panel->SetSizer(mainSizer);

	//Sorting buttons that call main sorting functions and repopulate the table
	sortByIdBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		main->SortStudentsByID();
		PopulateStudentTable(main);
		});

	sortByNameBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		main->SortStudentsByName();
		PopulateStudentTable(main);
		});

	// Open AddStudentFrame on click
	addStudentBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		// Assuming you have an AddStudentFrame class
		AddStudentFrame* frame = new AddStudentFrame(main);
		frame->ShowModal();
		PopulateStudentTable(main);
		});

	return panel;
}