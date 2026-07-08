namespace Car_Race
{
    partial class Form1
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            this.components = new System.ComponentModel.Container();
            this.guna2VSeparator1 = new Guna.UI2.WinForms.Guna2VSeparator();
            this.guna2VSeparator2 = new Guna.UI2.WinForms.Guna2VSeparator();
            this.guna2VSeparator3 = new Guna.UI2.WinForms.Guna2VSeparator();
            this.guna2VSeparator4 = new Guna.UI2.WinForms.Guna2VSeparator();
            this.guna2VSeparator5 = new Guna.UI2.WinForms.Guna2VSeparator();
            this.timer1 = new System.Windows.Forms.Timer(this.components);
            this.pbredcar = new System.Windows.Forms.PictureBox();
            this.pbcar = new System.Windows.Forms.PictureBox();
            this.label1 = new System.Windows.Forms.Label();
            this.button1 = new System.Windows.Forms.Button();
            this.label2 = new System.Windows.Forms.Label();
            ((System.ComponentModel.ISupportInitialize)(this.pbredcar)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.pbcar)).BeginInit();
            this.SuspendLayout();
            // 
            // guna2VSeparator1
            // 
            this.guna2VSeparator1.FillColor = System.Drawing.Color.White;
            this.guna2VSeparator1.FillThickness = 10;
            this.guna2VSeparator1.Location = new System.Drawing.Point(220, 3);
            this.guna2VSeparator1.Name = "guna2VSeparator1";
            this.guna2VSeparator1.Size = new System.Drawing.Size(45, 114);
            this.guna2VSeparator1.TabIndex = 0;
            // 
            // guna2VSeparator2
            // 
            this.guna2VSeparator2.FillColor = System.Drawing.Color.White;
            this.guna2VSeparator2.FillThickness = 10;
            this.guna2VSeparator2.Location = new System.Drawing.Point(220, 148);
            this.guna2VSeparator2.Name = "guna2VSeparator2";
            this.guna2VSeparator2.Size = new System.Drawing.Size(45, 114);
            this.guna2VSeparator2.TabIndex = 1;
            // 
            // guna2VSeparator3
            // 
            this.guna2VSeparator3.FillColor = System.Drawing.Color.White;
            this.guna2VSeparator3.FillThickness = 10;
            this.guna2VSeparator3.Location = new System.Drawing.Point(220, 293);
            this.guna2VSeparator3.Name = "guna2VSeparator3";
            this.guna2VSeparator3.Size = new System.Drawing.Size(45, 114);
            this.guna2VSeparator3.TabIndex = 2;
            // 
            // guna2VSeparator4
            // 
            this.guna2VSeparator4.FillColor = System.Drawing.Color.White;
            this.guna2VSeparator4.FillThickness = 10;
            this.guna2VSeparator4.Location = new System.Drawing.Point(220, 438);
            this.guna2VSeparator4.Name = "guna2VSeparator4";
            this.guna2VSeparator4.Size = new System.Drawing.Size(45, 114);
            this.guna2VSeparator4.TabIndex = 3;
            // 
            // guna2VSeparator5
            // 
            this.guna2VSeparator5.FillColor = System.Drawing.Color.White;
            this.guna2VSeparator5.FillThickness = 10;
            this.guna2VSeparator5.Location = new System.Drawing.Point(220, -142);
            this.guna2VSeparator5.Name = "guna2VSeparator5";
            this.guna2VSeparator5.Size = new System.Drawing.Size(45, 114);
            this.guna2VSeparator5.TabIndex = 4;
            // 
            // timer1
            // 
            this.timer1.Interval = 10;
            this.timer1.Tick += new System.EventHandler(this.timer1_Tick);
            // 
            // pbredcar
            // 
            this.pbredcar.BackColor = System.Drawing.Color.Transparent;
            this.pbredcar.Image = global::Car_Race.Properties.Resources.rcLnGj57i1;
            this.pbredcar.Location = new System.Drawing.Point(53, -142);
            this.pbredcar.Name = "pbredcar";
            this.pbredcar.Size = new System.Drawing.Size(59, 116);
            this.pbredcar.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.pbredcar.TabIndex = 6;
            this.pbredcar.TabStop = false;
            // 
            // pbcar
            // 
            this.pbcar.BackColor = System.Drawing.Color.Transparent;
            this.pbcar.Image = global::Car_Race.Properties.Resources.R__13_;
            this.pbcar.Location = new System.Drawing.Point(213, 398);
            this.pbcar.Name = "pbcar";
            this.pbcar.Size = new System.Drawing.Size(59, 116);
            this.pbcar.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.pbcar.TabIndex = 5;
            this.pbcar.TabStop = false;
            this.pbcar.Click += new System.EventHandler(this.pictureBox1_Click);
            this.pbcar.PreviewKeyDown += new System.Windows.Forms.PreviewKeyDownEventHandler(this.pictureBox1_PreviewKeyDown);
            // 
            // label1
            // 
            this.label1.AutoSize = true;
            this.label1.BackColor = System.Drawing.Color.Transparent;
            this.label1.Font = new System.Drawing.Font("Microsoft Sans Serif", 40F);
            this.label1.ForeColor = System.Drawing.Color.Yellow;
            this.label1.Location = new System.Drawing.Point(67, 120);
            this.label1.Name = "label1";
            this.label1.Size = new System.Drawing.Size(364, 76);
            this.label1.TabIndex = 7;
            this.label1.Text = "Car Racing";
            // 
            // button1
            // 
            this.button1.BackColor = System.Drawing.SystemColors.ActiveCaption;
            this.button1.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.button1.Font = new System.Drawing.Font("Microsoft Sans Serif", 29F);
            this.button1.Location = new System.Drawing.Point(121, 220);
            this.button1.Name = "button1";
            this.button1.Size = new System.Drawing.Size(238, 77);
            this.button1.TabIndex = 8;
            this.button1.Text = "Play";
            this.button1.UseVisualStyleBackColor = false;
            this.button1.Click += new System.EventHandler(this.button1_Click);
            // 
            // label2
            // 
            this.label2.AutoSize = true;
            this.label2.BackColor = System.Drawing.Color.Transparent;
            this.label2.Font = new System.Drawing.Font("Microsoft Sans Serif", 20F);
            this.label2.ForeColor = System.Drawing.SystemColors.ActiveCaptionText;
            this.label2.Location = new System.Drawing.Point(0, 3);
            this.label2.Name = "label2";
            this.label2.Size = new System.Drawing.Size(153, 39);
            this.label2.TabIndex = 9;
            this.label2.Text = "Score:00";
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(8F, 16F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.SystemColors.ControlDarkDark;
            this.ClientSize = new System.Drawing.Size(482, 553);
            this.Controls.Add(this.button1);
            this.Controls.Add(this.label1);
            this.Controls.Add(this.pbredcar);
            this.Controls.Add(this.pbcar);
            this.Controls.Add(this.guna2VSeparator5);
            this.Controls.Add(this.guna2VSeparator4);
            this.Controls.Add(this.guna2VSeparator3);
            this.Controls.Add(this.guna2VSeparator2);
            this.Controls.Add(this.guna2VSeparator1);
            this.Controls.Add(this.label2);
            this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedToolWindow;
            this.MaximumSize = new System.Drawing.Size(500, 600);
            this.MinimumSize = new System.Drawing.Size(500, 600);
            this.Name = "Form1";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "Car Racing";
            this.Load += new System.EventHandler(this.Form1_Load);
            this.KeyDown += new System.Windows.Forms.KeyEventHandler(this.MoveMyCar_Form1_KeyDown);
            ((System.ComponentModel.ISupportInitialize)(this.pbredcar)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.pbcar)).EndInit();
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private Guna.UI2.WinForms.Guna2VSeparator guna2VSeparator1;
        private Guna.UI2.WinForms.Guna2VSeparator guna2VSeparator2;
        private Guna.UI2.WinForms.Guna2VSeparator guna2VSeparator3;
        private Guna.UI2.WinForms.Guna2VSeparator guna2VSeparator4;
        private Guna.UI2.WinForms.Guna2VSeparator guna2VSeparator5;
        private System.Windows.Forms.Timer timer1;
        private System.Windows.Forms.PictureBox pbcar;
        private System.Windows.Forms.PictureBox pbredcar;
        private System.Windows.Forms.Label label1;
        private System.Windows.Forms.Button button1;
        private System.Windows.Forms.Label label2;
    }
}

