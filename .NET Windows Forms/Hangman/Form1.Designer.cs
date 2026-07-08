namespace Hangman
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
            this.label1 = new System.Windows.Forms.Label();
            this.lblword = new System.Windows.Forms.Label();
            this.txtletter = new System.Windows.Forms.TextBox();
            this.dead = new System.Windows.Forms.PictureBox();
            this.lefthand = new System.Windows.Forms.PictureBox();
            this.leftleg = new System.Windows.Forms.PictureBox();
            this.rightleg = new System.Windows.Forms.PictureBox();
            this.head = new System.Windows.Forms.PictureBox();
            this.righthand = new System.Windows.Forms.PictureBox();
            this.body = new System.Windows.Forms.PictureBox();
            this.button1 = new System.Windows.Forms.Button();
            this.label3 = new System.Windows.Forms.Label();
            this.label2 = new System.Windows.Forms.Label();
            this.checkBox1 = new System.Windows.Forms.CheckBox();
            this.txtword = new System.Windows.Forms.TextBox();
            ((System.ComponentModel.ISupportInitialize)(this.dead)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.lefthand)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.leftleg)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.rightleg)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.head)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.righthand)).BeginInit();
            ((System.ComponentModel.ISupportInitialize)(this.body)).BeginInit();
            this.SuspendLayout();
            // 
            // label1
            // 
            this.label1.AutoSize = true;
            this.label1.Font = new System.Drawing.Font("Comic Sans MS", 40.2F, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, ((byte)(0)));
            this.label1.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(255)))), ((int)(((byte)(128)))), ((int)(((byte)(0)))));
            this.label1.Location = new System.Drawing.Point(367, 9);
            this.label1.Name = "label1";
            this.label1.Size = new System.Drawing.Size(317, 95);
            this.label1.TabIndex = 0;
            this.label1.Text = "Hangman";
            // 
            // lblword
            // 
            this.lblword.AutoSize = true;
            this.lblword.Font = new System.Drawing.Font("Arial", 40.2F, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, ((byte)(0)));
            this.lblword.ForeColor = System.Drawing.Color.White;
            this.lblword.Location = new System.Drawing.Point(653, 186);
            this.lblword.Name = "lblword";
            this.lblword.Size = new System.Drawing.Size(0, 75);
            this.lblword.TabIndex = 1;
            this.lblword.Visible = false;
            // 
            // txtletter
            // 
            this.txtletter.Enabled = false;
            this.txtletter.Font = new System.Drawing.Font("Microsoft Sans Serif", 40F);
            this.txtletter.Location = new System.Drawing.Point(845, 314);
            this.txtletter.MaxLength = 1;
            this.txtletter.Name = "txtletter";
            this.txtletter.Size = new System.Drawing.Size(85, 83);
            this.txtletter.TabIndex = 2;
            this.txtletter.Visible = false;
            this.txtletter.TextChanged += new System.EventHandler(this.txtletter_TextChanged);
            this.txtletter.KeyDown += new System.Windows.Forms.KeyEventHandler(this.txtletter_KeyDown);
            // 
            // dead
            // 
            this.dead.BackColor = System.Drawing.Color.Transparent;
            this.dead.Image = global::Hangman.Properties.Resources.dead;
            this.dead.Location = new System.Drawing.Point(304, 127);
            this.dead.Name = "dead";
            this.dead.Size = new System.Drawing.Size(66, 67);
            this.dead.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.dead.TabIndex = 9;
            this.dead.TabStop = false;
            this.dead.Visible = false;
            // 
            // lefthand
            // 
            this.lefthand.BackColor = System.Drawing.Color.Transparent;
            this.lefthand.Image = global::Hangman.Properties.Resources.handlegright;
            this.lefthand.Location = new System.Drawing.Point(244, 235);
            this.lefthand.Name = "lefthand";
            this.lefthand.Size = new System.Drawing.Size(84, 99);
            this.lefthand.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.lefthand.TabIndex = 8;
            this.lefthand.TabStop = false;
            this.lefthand.Visible = false;
            // 
            // leftleg
            // 
            this.leftleg.BackColor = System.Drawing.Color.Transparent;
            this.leftleg.Image = global::Hangman.Properties.Resources.handlegright;
            this.leftleg.Location = new System.Drawing.Point(255, 384);
            this.leftleg.Name = "leftleg";
            this.leftleg.Size = new System.Drawing.Size(84, 99);
            this.leftleg.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.leftleg.TabIndex = 7;
            this.leftleg.TabStop = false;
            this.leftleg.Visible = false;
            // 
            // rightleg
            // 
            this.rightleg.BackColor = System.Drawing.Color.Transparent;
            this.rightleg.Image = global::Hangman.Properties.Resources.handleg;
            this.rightleg.Location = new System.Drawing.Point(334, 384);
            this.rightleg.Name = "rightleg";
            this.rightleg.Size = new System.Drawing.Size(84, 99);
            this.rightleg.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.rightleg.TabIndex = 6;
            this.rightleg.TabStop = false;
            this.rightleg.Visible = false;
            // 
            // head
            // 
            this.head.BackColor = System.Drawing.Color.Transparent;
            this.head.Image = global::Hangman.Properties.Resources.ellipse;
            this.head.Location = new System.Drawing.Point(286, 111);
            this.head.Name = "head";
            this.head.Size = new System.Drawing.Size(100, 99);
            this.head.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.head.TabIndex = 3;
            this.head.TabStop = false;
            this.head.Visible = false;
            // 
            // righthand
            // 
            this.righthand.BackColor = System.Drawing.Color.Transparent;
            this.righthand.Image = global::Hangman.Properties.Resources.handleg;
            this.righthand.Location = new System.Drawing.Point(345, 235);
            this.righthand.Name = "righthand";
            this.righthand.Size = new System.Drawing.Size(84, 99);
            this.righthand.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.righthand.TabIndex = 5;
            this.righthand.TabStop = false;
            this.righthand.Visible = false;
            // 
            // body
            // 
            this.body.BackColor = System.Drawing.Color.Transparent;
            this.body.Image = global::Hangman.Properties.Resources.line;
            this.body.Location = new System.Drawing.Point(220, 200);
            this.body.Name = "body";
            this.body.Size = new System.Drawing.Size(241, 188);
            this.body.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
            this.body.TabIndex = 4;
            this.body.TabStop = false;
            this.body.Visible = false;
            // 
            // button1
            // 
            this.button1.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(255)))), ((int)(((byte)(128)))), ((int)(((byte)(0)))));
            this.button1.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.button1.Font = new System.Drawing.Font("Microsoft Sans Serif", 40F);
            this.button1.Location = new System.Drawing.Point(646, 472);
            this.button1.Name = "button1";
            this.button1.Size = new System.Drawing.Size(302, 101);
            this.button1.TabIndex = 10;
            this.button1.Text = "Start";
            this.button1.UseVisualStyleBackColor = false;
            this.button1.Click += new System.EventHandler(this.button1_Click);
            this.button1.MouseEnter += new System.EventHandler(this.button1_MouseEnter);
            this.button1.MouseLeave += new System.EventHandler(this.button1_MouseLeave);
            // 
            // label3
            // 
            this.label3.AutoSize = true;
            this.label3.Font = new System.Drawing.Font("Comic Sans MS", 20F);
            this.label3.ForeColor = System.Drawing.Color.Yellow;
            this.label3.Location = new System.Drawing.Point(454, 127);
            this.label3.Name = "label3";
            this.label3.Size = new System.Drawing.Size(658, 47);
            this.label3.TabIndex = 11;
            this.label3.Text = "Guess the word before hanging the man!";
            // 
            // label2
            // 
            this.label2.AutoSize = true;
            this.label2.Font = new System.Drawing.Font("Comic Sans MS", 20F);
            this.label2.ForeColor = System.Drawing.Color.Yellow;
            this.label2.Location = new System.Drawing.Point(614, 330);
            this.label2.Name = "label2";
            this.label2.Size = new System.Drawing.Size(225, 47);
            this.label2.TabIndex = 12;
            this.label2.Text = "Enter letter:";
            this.label2.Visible = false;
            // 
            // checkBox1
            // 
            this.checkBox1.AutoSize = true;
            this.checkBox1.Font = new System.Drawing.Font("Microsoft Sans Serif", 20F);
            this.checkBox1.ForeColor = System.Drawing.Color.White;
            this.checkBox1.Location = new System.Drawing.Point(711, 423);
            this.checkBox1.Name = "checkBox1";
            this.checkBox1.Size = new System.Drawing.Size(181, 43);
            this.checkBox1.TabIndex = 13;
            this.checkBox1.Text = "2 Players";
            this.checkBox1.UseVisualStyleBackColor = true;
            this.checkBox1.CheckedChanged += new System.EventHandler(this.checkBox1_CheckedChanged);
            // 
            // txtword
            // 
            this.txtword.Font = new System.Drawing.Font("Microsoft Sans Serif", 30F);
            this.txtword.Location = new System.Drawing.Point(646, 209);
            this.txtword.MaxLength = 10;
            this.txtword.Name = "txtword";
            this.txtword.Size = new System.Drawing.Size(330, 64);
            this.txtword.TabIndex = 14;
            this.txtword.Visible = false;
            this.txtword.TextChanged += new System.EventHandler(this.txtword_TextChanged);
            this.txtword.KeyDown += new System.Windows.Forms.KeyEventHandler(this.txtword_KeyDown);
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(8F, 16F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.SystemColors.ActiveCaptionText;
            this.ClientSize = new System.Drawing.Size(1159, 616);
            this.Controls.Add(this.txtword);
            this.Controls.Add(this.checkBox1);
            this.Controls.Add(this.txtletter);
            this.Controls.Add(this.label2);
            this.Controls.Add(this.label3);
            this.Controls.Add(this.button1);
            this.Controls.Add(this.dead);
            this.Controls.Add(this.lefthand);
            this.Controls.Add(this.leftleg);
            this.Controls.Add(this.rightleg);
            this.Controls.Add(this.head);
            this.Controls.Add(this.righthand);
            this.Controls.Add(this.lblword);
            this.Controls.Add(this.label1);
            this.Controls.Add(this.body);
            this.Name = "Form1";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "Form1";
            this.Load += new System.EventHandler(this.Form1_Load);
            this.Paint += new System.Windows.Forms.PaintEventHandler(this.Form1_Paint);
            ((System.ComponentModel.ISupportInitialize)(this.dead)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.lefthand)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.leftleg)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.rightleg)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.head)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.righthand)).EndInit();
            ((System.ComponentModel.ISupportInitialize)(this.body)).EndInit();
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private System.Windows.Forms.Label label1;
        private System.Windows.Forms.Label lblword;
        private System.Windows.Forms.TextBox txtletter;
        private System.Windows.Forms.PictureBox head;
        private System.Windows.Forms.PictureBox body;
        private System.Windows.Forms.PictureBox righthand;
        private System.Windows.Forms.PictureBox rightleg;
        private System.Windows.Forms.PictureBox leftleg;
        private System.Windows.Forms.PictureBox lefthand;
        private System.Windows.Forms.PictureBox dead;
        private System.Windows.Forms.Button button1;
        private System.Windows.Forms.Label label3;
        private System.Windows.Forms.Label label2;
        private System.Windows.Forms.CheckBox checkBox1;
        private System.Windows.Forms.TextBox txtword;
    }
}

