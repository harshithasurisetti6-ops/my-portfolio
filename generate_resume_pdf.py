"""
PDF Generator for Surisetti Harshitha's Resume.
"""
import os

class SimplePDF:
    def __init__(self, filename="public/Navya_Ramani_Resume.pdf", page_width=595.28, page_height=841.89):
        self.filename = filename
        self.width = page_width
        self.height = page_height
        self.stream_commands = []
        
    def set_fill_color(self, r, g, b):
        self.stream_commands.append(f"{r:.3f} {g:.3f} {b:.3f} rg")
        
    def set_stroke_color(self, r, g, b):
        self.stream_commands.append(f"{r:.3f} {g:.3f} {b:.3f} RG")
        
    def set_line_width(self, w):
        self.stream_commands.append(f"{w:.2f} w")
        
    def rect(self, x, y, w, h, fill=True, stroke=False):
        op = "B" if (fill and stroke) else ("f" if fill else "S")
        self.stream_commands.append(f"{x:.2f} {y:.2f} {w:.2f} {h:.2f} re {op}")
        
    def text(self, text_str, x, y, font="F1", size=10, color=(0.1, 0.1, 0.1)):
        self.set_fill_color(*color)
        escaped = text_str.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')
        self.stream_commands.append(f"BT /{font} {size:.2f} Tf {x:.2f} {y:.2f} Td ({escaped}) Tj ET")
        
    def build(self):
        stream_data = "\n".join(self.stream_commands).encode('latin1')
        stream_len = len(stream_data)
        
        objects = []
        objects.append(b"<< /Type /Catalog /Pages 2 0 R >>")
        objects.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
        objects.append(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {self.width:.2f} {self.height:.2f}] "
            f"/Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>".encode('latin1')
        )
        objects.append(
            f"<< /Length {stream_len} >>\nstream\n".encode('latin1') + stream_data + b"\nendstream"
        )
        objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
        objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
        objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>")
        
        os.makedirs(os.path.dirname(self.filename), exist_ok=True)
        with open(self.filename, "wb") as f:
            f.write(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
            offsets = []
            for i, obj in enumerate(objects):
                offsets.append(f.tell())
                f.write(f"{i+1} 0 obj\n".encode('latin1'))
                f.write(obj)
                f.write(b"\nendobj\n")
            
            xref_offset = f.tell()
            f.write(f"xref\n0 {len(objects)+1}\n".encode('latin1'))
            f.write(b"0000000000 65535 f \n")
            for offset in offsets:
                f.write(f"{offset:010d} 00000 n \n".encode('latin1'))
            
            f.write(f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode('latin1'))
        print(f"Successfully generated {self.filename} ({os.path.getsize(self.filename)} bytes)")

def generate_resume(output_path):
    pdf = SimplePDF(output_path, 595.28, 841.89)
    
    # Dark Header
    pdf.set_fill_color(0.04, 0.06, 0.12)
    pdf.rect(0, 725, 595.28, 117, fill=True, stroke=False)
    
    # Cyan Accent Bar
    pdf.set_fill_color(0.0, 0.85, 0.95)
    pdf.rect(0, 721, 595.28, 4, fill=True, stroke=False)
    
    # Header Information
    pdf.text("SURISETTI HARSHITHA", 36, 794, font="F2", size=23, color=(1.0, 1.0, 1.0))
    pdf.text("AI Developer | Data Scientist | Cloud & GenAI Specialist", 36, 774, font="F2", size=10.5, color=(0.0, 0.88, 1.0))
    
    # Contact Links
    pdf.text("Email: harshithasurisetti6@gmail.com   |   Mobile: +91 9347202581   |   Andhra Pradesh, India", 36, 752, font="F1", size=8.5, color=(0.85, 0.9, 0.95))
    pdf.text("LinkedIn: linkedin.com/in/harshitha-surisetti   |   GitHub: github.com/harshithasurisetti6-ops", 36, 738, font="F1", size=8.5, color=(0.85, 0.9, 0.95))
    
    y = 702
    
    def section_header(title, y_pos):
        pdf.set_fill_color(0.06, 0.12, 0.24)
        pdf.rect(36, y_pos - 3, 523, 17, fill=True, stroke=False)
        pdf.set_fill_color(0.0, 0.75, 0.95)
        pdf.rect(36, y_pos - 3, 4, 17, fill=True, stroke=False)
        pdf.text(title.upper(), 46, y_pos + 2, font="F2", size=10, color=(1.0, 1.0, 1.0))
        return y_pos - 18

    # --- TECHNICAL SKILLS ---
    y = section_header("Technical Skills", y)
    skills = [
        ("Languages", "Python, Java, JavaScript, SQL, C, C++"),
        ("ML / AI", "Supervised ML, XGBoost, LSTM, Scikit-Learn, PyTorch / TF"),
        ("GenAI", "LLMs, Prompt Engineering, AI Agents, Gemini API"),
        ("Cloud", "Azure (ADF, Databricks, ML, Storage), AWS (EC2, Lambda, S3)"),
        ("Data Engineering", "PySpark, ETL, Delta Lake"),
        ("Tools & Soft Skills", "Git / GitHub, Docker, Power BI, VS Code | Adaptability, Collaboration, Communication")
    ]
    for cat, items in skills:
        pdf.text(f"-  {cat}: ", 40, y, font="F2", size=8.5, color=(0.1, 0.15, 0.25))
        pdf.text(items, 155, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
        y -= 12
    y -= 4

    # --- INTERNSHIP ---
    y = section_header("Internship Experience", y)
    pdf.text("Futurense Technology", 40, y, font="F2", size=9.5, color=(0.05, 0.15, 0.3))
    pdf.text("Business Analyst Intern", 190, y, font="F3", size=9, color=(0.3, 0.35, 0.4))
    pdf.text("Jun 26 - Aug 26", 470, y, font="F1", size=8.5, color=(0.4, 0.45, 0.5))
    y -= 13
    
    intern_bullets = [
        "Collaborated with a cross-functional team to analyze 5+ business datasets and derive key insights.",
        "Executed data cleaning, feature engineering, and exploratory analysis to enhance model readiness.",
        "Uncovered customer behaviour patterns and operational inefficiencies to guide strategic actions."
    ]
    for b in intern_bullets:
        pdf.text(f"-  {b}", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
        y -= 11.5
    y -= 4

    # --- PROJECTS ---
    y = section_header("Featured Projects", y)
    
    # Project 1: AI Health Prediction System
    pdf.text("AI Health Prediction System", 40, y, font="F2", size=9.5, color=(0.05, 0.15, 0.3))
    pdf.text("Python, AWS Lambda & EC2, Scikit-learn, Pandas, React | Apr 26", 210, y, font="F3", size=8, color=(0.0, 0.45, 0.7))
    y -= 11
    pdf.text("- Engineered a Random Forest-based health risk model using SMOTE, feature engineering, and categorical encoding.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Deployed the model on AWS Lambda and integrated it into a React web app for real-time risk predictions.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Implemented SHAP explainability and leveraged Generative AI to generate personalized health reports.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 13

    # Project 2: Zomato Clone Application
    pdf.text("Zomato Clone Application", 40, y, font="F2", size=9.5, color=(0.05, 0.15, 0.3))
    pdf.text("Python, MySQL, Tkinter, mysql-connector | Jul 26", 260, y, font="F3", size=8, color=(0.0, 0.45, 0.7))
    y -= 11
    pdf.text("- Developed a Zomato-style desktop app using Python and MySQL, replicating core platform functions.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Built a secure backend with mysql-connector for authentication, profile management, and data handling.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Simulated 100+ order transactions to validate system logic, data integrity, and workflow efficiency.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 13

    # Project 3: Azure Cloud Infrastructure Deployment
    pdf.text("Azure Cloud Infrastructure Deployment", 40, y, font="F2", size=9.5, color=(0.05, 0.15, 0.3))
    pdf.text("Microsoft Azure, Virtual Machines, Linux, SSH | Jan 26", 245, y, font="F3", size=8, color=(0.0, 0.45, 0.7))
    y -= 11
    pdf.text("- Deployed an Azure Virtual Machine and configured cloud infrastructure for application hosting.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Implemented networking and security using Virtual Networks and Network Security Groups.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 11
    pdf.text("- Configured a web server on the VM to demonstrate cloud-based application deployment.", 48, y, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
    y -= 15

    # --- CERTIFICATIONS & ACHIEVEMENTS ---
    y = section_header("Certifications & Achievements", y)
    
    col1_x = 40
    pdf.text("CERTIFICATIONS", col1_x, y, font="F2", size=9, color=(0.0, 0.45, 0.7))
    y_cert = y - 11
    certs = [
        "Professional Data Science | Oracle (Oct 25)",
        "SQL (Intermediate) | HackerRank (Sep 25)",
        "DP-900: Azure Data Fundamentals | Microsoft (Dec 25)"
    ]
    for c in certs:
        pdf.text(f"- {c}", col1_x, y_cert, font="F1", size=8.5, color=(0.25, 0.3, 0.35))
        y_cert -= 11
        
    col2_x = 300
    pdf.text("ACHIEVEMENTS", col2_x, y, font="F2", size=9, color=(0.0, 0.45, 0.7))
    y_ach = y - 11
    achs = [
        "Gained extensive hands-on experience with Python, SQL, and data visualization.",
        "Engineered end-to-end cloud and ML deployment pipelines on AWS & Azure."
    ]
    for a in achs:
        pdf.text(f"- {a}", col2_x, y_ach, font="F1", size=8, color=(0.25, 0.3, 0.35))
        y_ach -= 11
    y = min(y_cert, y_ach) - 6

    # --- EDUCATION ---
    y = section_header("Education", y)
    
    # LPU
    pdf.text("Lovely Professional University", 40, y, font="F2", size=9, color=(0.1, 0.15, 0.25))
    pdf.text("B.Tech in Computer Science and Engineering | CGPA: 5.2", 210, y, font="F1", size=8.5, color=(0.3, 0.35, 0.4))
    pdf.text("Aug 25 - Present | Phagwara, Punjab", 400, y, font="F3", size=8, color=(0.4, 0.45, 0.5))
    y -= 12
    
    # Narayana
    pdf.text("Narayana Jr. College", 40, y, font="F2", size=9, color=(0.1, 0.15, 0.25))
    pdf.text("Intermediate | Percentage: 90%", 210, y, font="F1", size=8.5, color=(0.3, 0.35, 0.4))
    pdf.text("Jun 24 - Mar 25 | Vishakapatnam, AP", 400, y, font="F3", size=8, color=(0.4, 0.45, 0.5))
    y -= 12

    # High School
    pdf.text("Bondapalli High School", 40, y, font="F2", size=9, color=(0.1, 0.15, 0.25))
    pdf.text("Matriculation | Percentage: 92%", 210, y, font="F1", size=8.5, color=(0.3, 0.35, 0.4))
    pdf.text("Jun 22 - Mar 23 | Vizianagaram, AP", 400, y, font="F3", size=8, color=(0.4, 0.45, 0.5))
    
    pdf.build()

if __name__ == "__main__":
    generate_resume("public/Navya_Ramani_Resume.pdf")
    generate_resume("public/Harshitha_Surisetti_Resume.pdf")
    generate_resume("public/resume.pdf")
