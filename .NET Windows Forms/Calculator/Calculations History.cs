using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using Class1;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Calculator
{
    public partial class Calculations_History : Form
    {
        public Calculations_History()
        {
            InitializeComponent();
        }

        private void Calculations_History_Load(object sender, EventArgs e)
        {

            if (Class1.Class1.calculations.Count > 0)
            {
                foreach (Class1.Class1.calculation calc in Class1.Class1.calculations)
                {
                    ListViewItem item = new ListViewItem(calc.n1.ToString());
                    item.SubItems.Add(calc.operation);
                    item.SubItems.Add(calc.n2.ToString());
                    item.SubItems.Add(calc.total.ToString());
                    listView1.Items.Add(item);

                }
            }
        }
    }
}
