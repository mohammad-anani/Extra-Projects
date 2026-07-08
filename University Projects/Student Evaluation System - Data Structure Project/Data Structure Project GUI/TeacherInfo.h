#pragma once
#include <wx/wx.h>
#include <wx/dataview.h>
#include <wx/scrolwin.h>
#include "Teacher.h"
#include "AddSchedule.h"
#include <string>

using namespace std;

class TeacherInfoFrame : public wxFrame
{
public:
	TeacherInfoFrame(wxWindow* parent, Main* mainparam, Teacher* teacher)
		: wxFrame(parent, wxID_ANY, "Teacher Info", wxDefaultPosition, wxSize(800, 600)), main(mainparam), m_teacher(teacher)
	{
		//for scrollable window
		wxScrolled<wxPanel>* scrollPanel = new wxScrolled<wxPanel>(this, wxID_ANY);
		wxColour myBackgroundColor(248, 248, 255);
		scrollPanel->SetBackgroundColour(myBackgroundColor);

		wxFont titleFont(18, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);
		wxFont labelFont(14, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);
		wxFont tableFont(12, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_NORMAL);

		wxBoxSizer* mainSizer = new wxBoxSizer(wxVERTICAL);
		wxPanel* cardPanel = new wxPanel(scrollPanel);
		cardPanel->SetBackgroundColour(wxColour(255, 255, 255));
		wxBoxSizer* cardSizer = new wxBoxSizer(wxVERTICAL);

		wxStaticText* titleText = new wxStaticText(cardPanel, wxID_ANY, "Teacher Info");
		titleText->SetFont(titleFont);
		cardSizer->Add(titleText, 0, wxALIGN_CENTER | wxBOTTOM, 10);

		auto AddLabel = [&](const string& text, wxWindow* parent) {
			wxStaticText* label = new wxStaticText(parent, wxID_ANY, text);
			label->SetFont(labelFont);
			return label;
			};

		auto AddCardLabel = [&](const string& text) {
			cardSizer->Add(AddLabel(text, cardPanel), 0, wxLEFT | wxRIGHT | wxBOTTOM, 5);
			};

		//display data
		AddCardLabel("ID: " + to_string(m_teacher->getID()));
		AddCardLabel("Name: " + m_teacher->getFullName());
		AddCardLabel("Age: " + to_string(m_teacher->getAge()));
		AddCardLabel("Email: " + m_teacher->getEmail());
		AddCardLabel("Salary: " + to_string(m_teacher->getSalary()));
		AddCardLabel("Average Rating: " + to_string(m_teacher->getAverageRating()));

		cardPanel->SetSizer(cardSizer);
		mainSizer->Add(cardPanel, 0, wxEXPAND | wxALL, 10);

		//Feedbacks of teacher
		wxStaticText* feedbackLabel = AddLabel("Feedbacks:", scrollPanel);
		mainSizer->Add(feedbackLabel, 0, wxLEFT | wxTOP, 10);

		m_feedbackStore = new wxDataViewListStore();
		m_feedbackTable = new wxDataViewCtrl(scrollPanel, wxID_ANY, wxDefaultPosition, wxSize(750, 150));
		m_feedbackTable->AssociateModel(m_feedbackStore);
		m_feedbackTable->AppendTextColumn("Rating", 0, wxDATAVIEW_CELL_INERT, 100);
		m_feedbackTable->AppendTextColumn("Notes", 1, wxDATAVIEW_CELL_INERT, 400);
		m_feedbackTable->SetFont(tableFont);
		PopulateFeedbackTable();
		mainSizer->Add(m_feedbackTable, 0, wxEXPAND | wxALL, 5);

		//Schedules of teacher
		wxStaticText* scheduleLabel = AddLabel("Schedules:", scrollPanel);
		mainSizer->Add(scheduleLabel, 0, wxLEFT | wxTOP, 10);

		m_scheduleStore = new wxDataViewListStore();
		m_scheduleTable = new wxDataViewCtrl(scrollPanel, wxID_ANY, wxDefaultPosition, wxSize(750, 150));
		m_scheduleTable->AssociateModel(m_scheduleStore);
		m_scheduleTable->AppendTextColumn("Day", 0, wxDATAVIEW_CELL_INERT, 100);
		m_scheduleTable->AppendTextColumn("Start Time", 1, wxDATAVIEW_CELL_INERT, 100);
		m_scheduleTable->AppendTextColumn("End Time", 2, wxDATAVIEW_CELL_INERT, 100);
		m_scheduleTable->AppendTextColumn("Subject", 3, wxDATAVIEW_CELL_INERT, 150);
		m_scheduleTable->SetFont(tableFont);
		PopulateScheduleTable();
		mainSizer->Add(m_scheduleTable, 0, wxEXPAND | wxALL, 5);

		//Add schedule button
		wxButton* addScheduleBtn = new wxButton(scrollPanel, wxID_ANY, "Add Schedule");

		wxFont buttonFont(16, wxFONTFAMILY_DEFAULT, wxFONTSTYLE_NORMAL, wxFONTWEIGHT_BOLD);

		addScheduleBtn->SetFont(buttonFont);

		mainSizer->Add(addScheduleBtn, 0, wxALIGN_CENTER | wxBOTTOM | wxTOP, 15);

		addScheduleBtn->Bind(wxEVT_BUTTON, [this](wxCommandEvent&) {
			// Pass the teacher pointer so the schedule can be added to them
			AddScheduleFrame* frame = new AddScheduleFrame(this, this->main, m_teacher->getID());

			//show modal to lock parent window
			frame->ShowModal();
			// Refresh the schedule table after the dialog is closed
			this->PopulateScheduleTable();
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
	Teacher* m_teacher;
	Main* main;
	wxDataViewListStore* m_feedbackStore;
	wxDataViewCtrl* m_feedbackTable;
	wxDataViewListStore* m_scheduleStore;
	wxDataViewCtrl* m_scheduleTable;

	void PopulateFeedbackTable()
	{
		m_feedbackStore->DeleteAllItems();
		for (int i = 0; i < m_teacher->getFeedbacks().GetSize(); i++)
		{
			Feedback& f = m_teacher->getFeedbacks().At(i);
			wxVector<wxVariant> row;
			row.push_back(wxVariant(to_string(f.getRate())));
			row.push_back(wxVariant(f.getNotes()));
			m_feedbackStore->AppendItem(row);
		}
	}

	void PopulateScheduleTable()
	{
		m_scheduleStore->DeleteAllItems();
		for (int i = 0; i < m_teacher->getSchedules().GetSize(); i++)
		{
			Schedule& s = m_teacher->getSchedules().At(i);
			wxVector<wxVariant> row;
			row.push_back(wxVariant(s.getWeekDay()));
			row.push_back(wxVariant(s.getFromTime()));
			row.push_back(wxVariant(s.getToTime()));
			row.push_back(wxVariant(s.getSubject()));
			m_scheduleStore->AppendItem(row);
		}
	}
};