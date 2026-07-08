using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Diagnostics.Eventing.Reader;
using System.Drawing;
using System.Linq;
using System.Text;
using Class1;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Calculator
{
   
    public partial class Form1 : Form
    {

        float? n1, n2;
        float total;
        bool isDecimal1 = false;
        bool isDecimal2 = false;
        int n1decimals = 0;
        int n2decimals = 0;
        bool isSecond = false;
        string n1point, n2point;
        Button btn=new Button();
        string operation;

        void UpdateTotal()
        {
            if (n1 == null)
                { lbltotal.Text = "";
                return;
            }
            if (n2 != null)
                lbltotal.Text = n1.ToString()+ operation + n2.ToString()+ n2point;
            else
                lbltotal.Text = n1.ToString() + n1point+ operation;
        }
        private void SelectOperation(object sender, EventArgs e)
        {
            if (!string.IsNullOrEmpty(operation))
                return;

            btn=(Button)sender;
            operation = btn.Tag.ToString();
            UpdateTotal();
            isSecond = true;
            isDecimal1 = false;
        }

        private void button16_Click(object sender, EventArgs e)
        {
            if (n1==null)
            {
                return;              
            }
            if (lbltotal.Text[lbltotal.Text.Length - 1].ToString() == ".")
            {
                if (!isSecond)
                { lbltotal.Text.Remove(lbltotal.Text.Length - 1, 1);
                    n1point = "";
                    isDecimal1 = false;
                    UpdateTotal();
                    return; 
                }
               else
                  { 
                    lbltotal.Text.Remove(lbltotal.Text.Length - 1, 1); 
                n2point = "";
                    isDecimal2 = false;
                    UpdateTotal();
                    return;
                }
                

            }
            if (n2 == null)
            {
                if (string.IsNullOrEmpty(operation))
                {
                    if (n1 == 0)
                    {
                        n1 = null;
                       
                    }
                    else if (!isDecimal1)
                        n1 = (int)n1 / 10;
                    else
                    {
                        int tens = (int)Math.Pow(10, n1decimals - 1);
                        n1 *= tens;
                        n1 = (float)Math.Floor((double)n1);
                        n1 /= tens;
                        if (n1decimals == 1)
                            n1point = ".";
                        n1decimals--;
                    }
                }
                else
                {
                    operation = "";
                }
              
            }
            else
            {
                if (n2 == 0)
                {
                    n2 = null;
                }

               else if (!isDecimal2)
                {
                    n2 = (int)n2 / 10;
                }
                else
                {
                    int tens = (int)Math.Pow(10, n2decimals - 1);
                    n2 *= tens;
                    n2 = (float)Math.Floor((double)n2);
                    n2 /= tens;
                    if (n2decimals == 1)
                        n2point = ".";
                    n2decimals--;
                }
                
            }
            UpdateTotal();
        }

        private void button15_Click(object sender, EventArgs e)
        {
            if(n1==null||n2==null)
            {
                return;
            }
            switch (operation)
            {
                
                case "x":
                    total = (float)(n1 * n2);
                    lbltotal.Text = total.ToString(); break;
                case "-":

                    total = (float)(n1 - n2);
                    lbltotal.Text = total.ToString(); break;
                case "+":
                    total = (float)(n1 + n2);
                    lbltotal.Text = total.ToString(); break;
                case "/":
                    if(n2==0)
                    {
                        MessageBox.Show("Invalid Denominator!","Error",MessageBoxButtons.OK, MessageBoxIcon.Error);
                        return;
                    }
                    total = (float)(n1 / n2);
                    lbltotal.Text = total.ToString(); break;
                case "^":
                    total = (float)Math.Pow((double)n1,(double) n2);
                    lbltotal.Text = total.ToString();break;

            }

            Class1.Class1.calculation calculation = new Class1.Class1.calculation();
            calculation.total = total;
            calculation.n1 = n1;
            calculation.n2 = n2;
            calculation.operation = operation;
            Class1.Class1.calculations.Add(calculation);

            n1 = total;
            operation = "";
            isSecond = false;
            isDecimal1 = false;
            isDecimal2 = false;
            n1decimals = 0;
            n2decimals = 0;
            n2 = null;

         


        }

        private void button19_Click(object sender, EventArgs e)
        {
            Form frm = new Calculations_History();
            frm.ShowDialog();
        }

        private void button20_Click(object sender, EventArgs e)
        {
            
            if (!isSecond)
            {
                if (n1 == null)
                {
                    return;
                }
                isDecimal1 = true;
                 n1point = ".";
            }
            else
            {
                if (n2 == null)
                {
                    return;
                }
                isDecimal2 = true;
                n2point = ".";
            }
            UpdateTotal();
        }

        private void button14_Click(object sender, EventArgs e)
        {
            n1 = null;
            operation = "";
            isSecond = false;
            isDecimal1 = false;
            isDecimal2 = false;
            n1decimals = 0;
            n2decimals = 0;
            n2 = null;
            UpdateTotal();  
        }

        private void button17_Click(object sender, EventArgs e)
        {
            if(!isSecond)
            {
                if(n1!= null)
                {
                    n1 *= (-1);
                }
            }
            else
            {
                if(n2!= null)
                {
                    n2 *= (-1);
                }
            }
            UpdateTotal();
        }

        private void SelectNumber(object sender, EventArgs e)
        {
             btn = (Button)sender;
            if (!isSecond)
            {
                if(n1==null)
                { n1 = Convert.ToSingle(btn.Tag); }
                else if(isDecimal1)
                {
                    n1decimals++;
                    n1 += (Convert.ToSingle(btn.Tag) / (float)Math.Pow(10, n1decimals));
                    n1point = "";
                }
                else
                {
                    n1 *= 10;
                    n1 += Convert.ToSingle(btn.Tag);
                }
                

            }
            else
               {
                if (n2 == null)
                { n2 = Convert.ToSingle(btn.Tag); }
                else if (isDecimal2)
                {
                    n2decimals++;
                    n2 += (Convert.ToSingle(btn.Tag) / (float)Math.Pow(10, n2decimals));
                    n2point = "";
                }
                else
                {
                    n2 *= 10;
                    n2 += Convert.ToSingle(btn.Tag);
                }
             
            }

            UpdateTotal();
        }

        public Form1()
        {
            InitializeComponent();
        }

        
       
    }
}
