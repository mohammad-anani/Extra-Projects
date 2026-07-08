using Guna.UI2.WinForms;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Car_Race
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        List<Guna2VSeparator> road = new List<Guna2VSeparator> ();

        Point bottom = new Point(165, 475);
        Point top = new Point(165, -114);
       
        private void Form1_Load(object sender, EventArgs e)
        {
            road.Add(guna2VSeparator4);
            road.Add(guna2VSeparator3);
            road.Add(guna2VSeparator2);
            road.Add(guna2VSeparator1);
            road.Add(guna2VSeparator5);
            pbredcar.Location = new Point(rnd.Next(0, 320), top.Y);
            this.Focus();

        }


        void AddScore()
        {
                score++;
                label2.Text = "Score:" + score.ToString("D2");
            
        }
        private void timer1_Tick(object sender, EventArgs e)
        {
            MoveRoad();
            MoveRedCar();
            CheckIfMyCarTouchesRedCar();
        }

        void MoveRoad()
        {
            guna2VSeparator5.Top +=5;
            guna2VSeparator1.Top +=5;
            guna2VSeparator2.Top +=5;
            guna2VSeparator3.Top +=5;
            guna2VSeparator4.Top +=5;
            

            foreach(Guna2VSeparator item in road)
            {
              
                if (item.Location.Y > bottom.Y)
                {
                    item.Location = top;
                  
                }
            }

        }

        void Lost()
        {
            label1.Text = "You Lost";
            button1.Text = "Replay";
            label1.Visible = true;
            button1.Visible = true;
            timer1.Enabled = false;
            button1.Focus();
        }

        void CheckIfMyCarTouchesRedCar()
        {
            if (!(pbcar.Right <= pbredcar.Right + pbcar.Size.Width-2 && pbcar.Right >= pbredcar.Left+2))
            {
                return;
            }  

            if(!(pbcar.Top<pbredcar.Bottom && pbcar.Top>pbredcar.Top-pbcar.Size.Height))
            {
                return;
            }


            Lost();

           
        }

        Random rnd= new Random();
        void MoveRedCar()
        {
            pbredcar.Top += 5;
            if (pbredcar.Location.Y > bottom.Y)
            {
                pbredcar.Location = new Point(rnd.Next(0,320),top.Y);
                AddScore();

            }
        }
        private void pictureBox1_Click(object sender, EventArgs e)
        {

        }

        private void pictureBox1_PreviewKeyDown(object sender, PreviewKeyDownEventArgs e)
        {
          
        }

       

        private void MoveMyCar_Form1_KeyDown(object sender, KeyEventArgs e)
        {
            if (e.KeyCode == Keys.Right)
            {
              if(pbcar.Right<363)
                pbcar.Location = new Point(pbcar.Location.X + 5, pbcar.Location.Y);
            }
            else if (e.KeyCode == Keys.Left)
            {
                if (pbcar.Location.X > 0)
                    pbcar.Location = new Point(pbcar.Location.X - 5, pbcar.Location.Y);
            }
        }

        int score = 0;
        private void button1_Click(object sender, EventArgs e)
        {
            label1.Visible = false;
            button1.Visible= false;
            timer1.Enabled = true;
            pbcar.Location = new Point(165, 313);
            score= 0;
            label2.Text = "Score:"+score.ToString("D2");
            pbredcar.Location = new Point(rnd.Next(0, 320), top.Y);
            this.Focus();
            
        }
    }
}
