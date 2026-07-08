using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Diagnostics.Tracing;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Hangman
{
    public partial class Form1 : Form
    {
        int WrongAnswer = 0;
        public Form1()
        {
            InitializeComponent();
        }

        List<string> words= new List<string>();
        string word;
        List<char> UsedLetters= new List<char>();
        char[] temp;
        Random rnd = new Random();
        bool twoPlayers;
      
        void DrawMan()
        {
            switch(WrongAnswer)
            {
                case 1:
                    head.Visible = true;
                    break;
                case 2:
                    body.Visible = true;
                    head.BringToFront();
                    break;
                case 3:
                    righthand.Visible = true;
                   
                    break;
                case 4:
                    lefthand.Visible = true;
                   
                    break;
                case 5:
                    rightleg.Visible = true;
                    break;
                case 6:
                    leftleg.Visible = true;
                    break;
                case 7:
                    dead.Visible = true;
                    dead.BringToFront();
                    break;
            }
            
        }
        private void Form1_Paint(object sender, PaintEventArgs e)
        {
            Color white=Color.White;
            Pen pen = new Pen(white);
            pen.StartCap = System.Drawing.Drawing2D.LineCap.Square;
            pen.EndCap=System.Drawing.Drawing2D.LineCap.Square;
            pen.Width = 3;
            e.Graphics.DrawLine(pen, 50, 400, 150, 400);
            e.Graphics.DrawLine(pen, 100, 400, 100, 50);
            e.Graphics.DrawLine(pen, 100, 50, 250, 50);
            e.Graphics.DrawLine(pen, 250, 50, 250, 100);
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            words.Add("apple");
            words.Add("paper");
            words.Add("table");
            words.Add("source");
            words.Add("tshirt");
            words.Add("video");
            words.Add("laptop");
            words.Add("programming");
            words.Add("university");
            words.Add("transportation");
            words.Add("family");
        }

        private void button1_MouseEnter(object sender, EventArgs e)
        {
            button1.BackColor = Color.Yellow;
        }

        private void button1_MouseLeave(object sender, EventArgs e)
        {
            button1.BackColor = Color.Orange;
        }

        void GenerateWord()
        {
            word = words[rnd.Next(0, 9)];
        }

        void Emptylblword()
        {
            lblword.Text = string.Empty;
        }

        void FillLblwordwithDashes()
        {
            for(int i=0;i<word.Length; i++)
            {
                temp[i] = '-';
            }
            lblword.Text = new string(temp);
        }

        void UpdateLbl()
        {
            lblword.Text = new string(temp);
        }

        void DeleteMan()
        {
            head.Visible = false;
            righthand.Visible = false;
            lefthand.Visible = false;
            body.Visible = false;
            leftleg.Visible = false;
            rightleg.Visible = false;
        }
        private void button1_Click(object sender, EventArgs e)
        {
            DeleteMan();
            if (twoPlayers)
            {
                
                MessageBox.Show("Hide the screen from the other player and insert a word","Message",MessageBoxButtons.OK,MessageBoxIcon.Hand);
                txtword.Visible = true;
                txtword.Focus();
            }
            else
            {
                txtletter.Visible = true;
                label2.Visible = true;
                button1.Enabled = false;
                GenerateWord();
                temp = new char[word.Length];
                Emptylblword();
                lblword.Visible = true;
                FillLblwordwithDashes();
                txtletter.Enabled = true;
                txtletter.Focus();
            }

        }

       

        bool IsUsedLetter()
        {
            foreach(char c in UsedLetters)
            {
                if (c == txtletter.Text[0]) return true;
            }
            return false;
        }

        bool IsLetterInWord()
        {
            foreach(char c in word)
            {
                if(c == txtletter.Text[0])return true;
            }
            WrongAnswer++;
            return false;
        }

        void Replace()
        {
            
            for(int i=0;i<word.Length;i++)
            {
                if(txtletter.Text[0] == word[i])
                {
                    temp[i] = txtletter.Text[0];
                }
            }
            UpdateLbl();
        }

        void EndGame()
        {
            word = string.Empty;
            lblword.Visible = false;
            button1.Enabled = true;
            txtletter.Visible = false;
            label2.Visible = false;
            button1.Text = "Restart";
            UsedLetters.Clear();
            checkBox1.Visible = true;
            WrongAnswer = 0;
            txtword.Text = string.Empty;
        }

        private void txtletter_KeyDown(object sender, KeyEventArgs e)
        {
            if(e.KeyCode == Keys.Enter)
            {
                if (txtletter.Text == string.Empty)
                {
                    MessageBox.Show("Enter Letter!","Message",MessageBoxButtons.OK,MessageBoxIcon.Stop);
                    return;
                }
                if(IsUsedLetter())
                {
                    MessageBox.Show("Used Letter!", "Message", MessageBoxButtons.OK, MessageBoxIcon.Stop);
                    txtletter.Text = string.Empty;
                    return;
                }
                if(!IsLetterInWord())
                {
                    DrawMan();
                }
                else
                {
                    Replace();
                }
                UsedLetters.Add(txtletter.Text[0]);
                txtletter.Text = string.Empty;
                if(lblword.Text==word)
                {
                    MessageBox.Show("Good Job!\nWord is : " + word, "Game Over");
                    EndGame();
                    return;
                }
                if(WrongAnswer==7)
                {
                    MessageBox.Show("You Lost!\nWord is : " + word,"Game Over");
                    EndGame();
                   
                }
                
            }

        }

        private void txtletter_TextChanged(object sender, EventArgs e)
        {

        }

        private void checkBox1_CheckedChanged(object sender, EventArgs e)
        {
            if(checkBox1.Checked)
            {
                twoPlayers = true;
            }
            else
                { twoPlayers = false; }
        }

        private void txtword_KeyDown(object sender, KeyEventArgs e)
        {
            if(e.KeyCode == Keys.Enter)
            {
                if(txtword.Text==string.Empty)
                {
                    MessageBox.Show("Enter Word!","Message",MessageBoxButtons.OK, MessageBoxIcon.Stop);
                    return;
                }
                checkBox1.Visible = false;
                txtword.Visible = false;
                txtletter.Visible = true;
                label2.Visible = true;
                button1.Enabled = false;
                word= txtword.Text;
                temp = new char[word.Length];
                Emptylblword();
                lblword.Visible = true;
                FillLblwordwithDashes();
                txtletter.Enabled = true;
                txtletter.Focus();
            }
        }

        private void txtword_TextChanged(object sender, EventArgs e)
        {

        }
    }
}
