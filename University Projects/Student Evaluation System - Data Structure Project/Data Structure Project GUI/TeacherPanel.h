#pragma once
#include <wx/wx.h>
#include "Teacher.h"
#include "Main.h"
#include <string>
#include <wx/dataview.h>
#include "TeacherInfo.h"
#include "AddTeacher.h"
using namespace std;

//Main UI explanation previously provided in StudentPanel.h

static wxDataViewListStore* store;

void PopulateTeacherTable(Main* main)
{
	store->DeleteAllItems();

	for (int i = 0; i < main->GetTeachers().GetSize(); i++)
	{
		Teacher& t = main->GetTeachers().At(i);

		wxVector<wxVariant> row;
		row.push_back(wxVariant(to_string(t.getID())));
		row.push_back(wxVariant(t.getFullName()));
		row.push_back(wxVariant(to_string(t.getAge())));
		row.push_back(wxVariant(to_string(t.getAverageRating())));
		store->AppendItem(row);
	}
}

wxPanel* CreateTeacherPanel(wxWindow* parent, Main* main)
{
	wxPanel* panel = new wxPanel(parent, wxID_ANY);

	wxButton* sortByIdBtn = new wxButton(panel, wxID_ANY, "Sort by ID");
	wxButton* sortByNameBtn = new wxButton(panel, wxID_ANY, "Sort by Name");
	wxButton* sortByRatingBtn = new wxButton(panel, wxID_ANY, "Sort by Average Rating");
	wxButton* addTeacherBtn = new wxButton(panel, wxID_ANY, "Add Teacher");

	wxDataViewCtrl* table = new wxDataViewCtrl(panel, wxID_ANY, wxDefaultPosition, wxSize(700, 400));
	store = new wxDataViewListStore();

	table->AppendTextColumn("ID", 0, wxDATAVIEW_CELL_INERT, 100, wxALIGN_LEFT);
	table->AppendTextColumn("Name", 1, wxDATAVIEW_CELL_INERT, 200, wxALIGN_LEFT);
	table->AppendTextColumn("Age", 2, wxDATAVIEW_CELL_INERT, 100, wxALIGN_LEFT);
	table->AppendTextColumn("Average Rating", 3, wxDATAVIEW_CELL_INERT, 150, wxALIGN_LEFT);

	table->Bind(wxEVT_DATAVIEW_ITEM_ACTIVATED, [table, main](wxDataViewEvent& event) {
		wxDataViewItem item = event.GetItem();
		if (!item.IsOk()) return;

		unsigned int row = store->GetRow(item);

		Teacher& selectedTeacher = main->GetTeachers().At(row);
		TeacherInfoFrame* infoFrame = new TeacherInfoFrame(table->GetParent(), main, &selectedTeacher);
		infoFrame->Show();
		});

	//Right click context menu for deleting a teacher, with confirmation dialog
	table->Bind(wxEVT_DATAVIEW_ITEM_CONTEXT_MENU, [table, main](wxDataViewEvent& event) {
		wxDataViewItem item = event.GetItem();
		if (!item.IsOk()) return;

		unsigned int row = store->GetRow(item);

		Teacher& selectedTeacher = main->GetTeachers().At(row);

		int answer = wxMessageBox(
			"Are you sure you want to delete " + selectedTeacher.getFullName() + "?",
			"Confirm Delete",
			wxYES_NO | wxICON_QUESTION
		);

		if (answer == wxYES)
		{
			main->DeleteTeacher(selectedTeacher.getID());
			PopulateTeacherTable(main);
		}
		});

	table->AssociateModel(store);

	PopulateTeacherTable(main);

	wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
	wxBoxSizer* buttonSizer = new wxBoxSizer(wxHORIZONTAL);

	buttonSizer->Add(sortByIdBtn, 0, wxALL, 5);
	buttonSizer->Add(sortByNameBtn, 0, wxALL, 5);
	buttonSizer->Add(sortByRatingBtn, 0, wxALL, 5);
	buttonSizer->Add(addTeacherBtn, 0, wxALL, 5);

	mainSizer->Add(buttonSizer, 0, wxALIGN_LEFT);
	mainSizer->Add(table, 1, wxEXPAND | wxALL, 5);

	panel->SetSizer(mainSizer);

	sortByIdBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		main->SortTeachersByID();
		PopulateTeacherTable(main);
		});

	sortByNameBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		main->SortTeachersByName();
		PopulateTeacherTable(main);
		});

	sortByRatingBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		main->SortTeachersByRating();
		PopulateTeacherTable(main);
		});

	addTeacherBtn->Bind(wxEVT_BUTTON, [main](wxCommandEvent&) {
		AddTeacherFrame* frame = new AddTeacherFrame(main);
		frame->ShowModal();
		PopulateTeacherTable(main);
		});

	return panel;
}
