#include <iostream>
#include <cstdlib>
using namespace std;


int random(int from, int to)
{
	return rand() % (to - from + 1) + from;
}

int readnumberofrounds()
{
	int rounds;
		cout << "How many rounds do you want to play(1 to 10)?\n";
		cin >> rounds;
     while (rounds<0 || rounds>10 || cin.fail())
	 {
		 cin.clear();
		 cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
		 cout << "Invalid number,please try again\n";
		 cin >> rounds;
	 }
	return rounds;
}

int readchoice()
{
	int choicenum;
	do
	{
		cout << "Choose:[1]rock  [2]paper  [3]scissors?\n";
		cin >> choicenum;
	} while ((choicenum < 0) && (choicenum > 3));
	return choicenum;
}

int  botchoicer()
{
	return random(1, 3);
}

enum choice { rock = 1, paper = 2, scissors = 3 };
enum winner { player = 1, bot = 2, tie = 3 };

choice convert(int choicenum)
{
	switch (choicenum)
	{
	case 1:
			return choice::rock;
	case 2:
				return choice::paper;
	case 3:
		return choice::scissors;
	}
}
winner winnerofround(choice mychoice, choice botchoice)
{
	if (mychoice == choice::rock && botchoice == choice::paper)
	{
		return winner::bot;
	}
	else if (mychoice == choice::rock && botchoice == choice::scissors)
	{
		return winner::player;
	}
	else if (mychoice == choice::paper && botchoice == choice::rock)
	{
		return winner::player;

	}
	else if (mychoice == choice::paper && botchoice == choice::scissors)
	{
		return winner::bot;
	}
	else if (mychoice == choice::scissors && botchoice == choice::paper)
	{
		return winner::player;
	}
	else if (mychoice == choice::scissors && botchoice == choice::rock)
	{
		return winner::bot;
	}
	else if (mychoice == botchoice)
	{
		return winner::tie;
	}
}
string choiceprinter(choice thechoice)
{
		switch (thechoice)
		{
		case choice::rock:
			return "Rock";
		case choice::paper:
			return "Paper";
		case choice::scissors:
			return "scissors";
		}
}
void counter(winner whowin, int& playerwins, int& botwins, int& ties)
{
	switch (whowin)
	{
	case winner::player:
		playerwins++;
		break;
	case winner::bot:
		botwins++;
		break;
	case winner::tie:
		ties++;
		break;
	}
}
string winnerprinter(winner whowin)
{
	switch (whowin)
	{
	case winner::player:
		return "Player";
	case winner::bot:
		return "Bot";
	case winner::tie:
		return "tie";
	}
}
void game(int rounds, int& playerwins, int& botwins, int& ties)
{
	cout << "\n\n                   {Game begins}\n\n";
	for (int s = 1; s <= rounds; s++)
	{
		cout << "Round [" << s << "] :\n\n";
		choice mychoice = convert(readchoice()), botchoice = convert(botchoicer());
		cout << "\nyour choice : " << choiceprinter(mychoice);
		cout << "\nbot choice  :" << choiceprinter(botchoice);
			winner whowin = winnerofround(mychoice, botchoice);
			cout << "\nwinner of round :" << winnerprinter(whowin) << endl << endl;
		counter(whowin, playerwins, botwins, ties);
	}
}
winner finalwinner(int playerwins, int botwins)
{
	if (playerwins > botwins)
	{
		system("color 2F"); cout << "\a";
		return winner::player;
	}
	else if (playerwins < botwins)
	{
		system("color 4F");
		return winner::bot;
	}
	else if (playerwins == botwins)
	{
		system("color 6F");
		return winner::tie;
	}
}
void printresult(winner whowin, int rounds, int playerwins, int botwins, int ties)
{
	cout << "\n\n               {GAME OVER}";
	cout << "\n\nNumber of rounds : " << rounds;
	cout << "\nplayer wins : " << playerwins;
	cout << "\nbot wins : " << botwins;
	cout << "\nties : " << ties;
	cout << "\nFinal winner : " << winnerprinter(whowin);
}

void ResetScreen()
{ system("cls");   
  system("color 0F");
}
int main()
{
	bool playagain;
	do
	{
		ResetScreen();
		int pw = 0, bw = 0, tie = 0, rounds = readnumberofrounds();
		game(rounds, pw, bw, tie);
		printresult(finalwinner(pw, bw), rounds, pw, bw, tie); cout << "\n\nDo you want to play again?(1 or 0)\n";
		
		cin >> playagain;
	} while (playagain);
}