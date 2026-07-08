using Memory_Game.Properties;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Memory_Game
{
    public partial class Form1 : Form
    {

        int score = 0;
        List<string> names = new List<string>();

        public Form1()
        {
            InitializeComponent();
        }

        Button btn1=null;
        Button btn2 =null;

        private void Mouse_Enter(object sender, EventArgs e)
        {
            Button btn=(Button)sender;
            btn.Size = new Size(70,70 );
            btn.Location=new Point(btn.Location.X+5,btn.Location.Y+5);
        }

        private void Mouse_Leave(object sender, EventArgs e)
        {
            Button btn = (Button)sender;
            btn.Size = new Size(78, 78);
            btn.Location = new Point(btn.Location.X -5, btn.Location.Y -5);

        }

        private void button37_MouseEnter(object sender, EventArgs e)
        {
            button37.BackColor = Color.OrangeRed;
        }

        private void button37_MouseLeave(object sender, EventArgs e)
        {
            button37.BackColor= Color.Tomato;
        }
        Button FindButton(string name)
        {
            
            foreach(Control c in panel1.Controls)
            {
                if(c.Name == name)
                    return (Button)c;
            }
            return null;
        }

        string n1, n2;
        Button bt1 = new Button();
         Button bt2=new Button();
        Random rnd = new Random();
        private void button37_Click(object sender, EventArgs e)
        {
            button37.Enabled = false;
           
            panel1.Enabled = true;
            
            for(int i=0; i<12;i++)
            {
                do
                n1="button"+ rnd.Next(1,24);
                while(names.Contains(n1));
                names.Add(n1);

                do
                    n2 = "button" + rnd.Next(1, 25);
                while (names.Contains(n2));
                names.Add(n2);

                bt1=FindButton(n1);
                bt2 = FindButton(n2);
                bt1.Tag = i;
                bt2.Tag = i;

            }
            timer1.Enabled = true;
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            
        }

        

        void OpenButton(Button btn)
        {
            btn.BackgroundImage = Resources.Brick_Block;
            btn.Text = btn.Tag.ToString();
            
        }

        void CloseButton(Button btn)
        {
            btn.BackgroundImage = Resources.Super_Mario_Odyssey_gallery;
            btn.Text = "";
        }

        bool Check(Button btn1,Button btn2)
        {
            if(btn1.Tag.ToString() == btn2.Tag.ToString()) return true;
            else
                return false;
        }

        int seconds = 0;
        int minutes = 0;
        private void timer1_Tick(object sender, EventArgs e)
        {
            seconds++;
            if(seconds==60)
            {
                minutes++;
                seconds = 0;
            }
           if(seconds<10)
            label2.Text="0"+seconds.ToString();
           else
            { label2.Text = seconds.ToString(); }

           if(minutes<10)
                label4.Text="0"+minutes.ToString();
           else
            label4.Text = minutes.ToString();
        }

        void CloseAll()
        {
            Button btn=new Button();
            foreach(Control c in panel1.Controls)
            {
                if(c!=button25)
                {
                    btn = (Button)c;
                    CloseButton(btn);
                   
                }
            }
           
        }
        void End()
        {
            panel1.Enabled = false;
           if( MessageBox.Show("Good Job!+\n"+"Time:"+
                minutes.ToString()+":"+seconds.ToString()
                +".\nPlay again?","Game Over",MessageBoxButtons.YesNo)==DialogResult.Yes)
            {
                CloseAll();
                names.Clear();
                button37.PerformClick();
                timer1.Enabled = false;
            }
        }
        private async void Mouse_Click(object sender, EventArgs e)
        {

            Button btn=(Button)sender;
            if (btn == btn2)
            {
                CloseButton(btn);
                btn2 = null;
                return;
            }
            else if (btn == btn1 && btn2==null)
            {
                CloseButton(btn);
                btn1 = null;
                return;
            }

            if (btn1 == null)
            {
                OpenButton(btn);
                btn1 = btn;
                return;
            }
            else if(btn2==null)
            {
                OpenButton(btn);
                btn2 = btn;
            }

            if (Check(btn1, btn2))
            {
                await Task.Delay(500);
                btn1.Text = "";
                btn2.Text="";
                btn1.Enabled = false;
                btn2.Enabled = false;
                score++;
                if(score<10)
                    label5.Text="0"+score.ToString();
                else
                label5.Text = score.ToString();
                btn1 = null;
                btn2 = null;
            }
            else
            {
                await Task.Delay(500);
                CloseButton(btn1);
                CloseButton(btn2);
                btn1 = null;
                btn2 = null;
            }
            if(score==12)
            {
                End(); 
            }
        }
    }
}
