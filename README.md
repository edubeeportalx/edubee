# 🐝 EDUBEE PORTAL - Premium Study Materials

A modern web application providing curated GATE exam preparation materials for Civil Engineering students.

## Features

- 📚 **Civil Engineering Subjects** - 6 core subjects with high-quality PDF notes
- 🎯 **Exam-Focused Content** - Curated by GATE experts
- 📖 **Easy Navigation** - Clean, intuitive interface
- 💾 **Offline Study** - Download PDFs for offline access
- ❓ **FAQ Section** - Common questions answered

## Subjects Covered

1. 🏗️ Design of Steel Structure
2. ⚙️ Engineering Mechanics
3. 🌿 Environmental Engineering
4. 🧱 Soil Mechanics
5. 🔩 Strength of Material
6. 🛣️ Transportation Engineering

## Setup & Installation

### Prerequisites
- Python 3.8+
- pip

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/edubeeportalx/edubee.git
   cd edubee
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the app:**
   ```bash
   streamlit run app.py
   ```

5. **Open in browser:**
   ```
   http://localhost:8501
   ```

## Deployment on Streamlit Cloud

1. **Fork this repository** on GitHub
2. **Sign up** at https://streamlit.io/cloud
3. **Create new app**:
   - GitHub repo: `edubeeportalx/edubee`
   - Branch: `main`
   - Main file path: `app.py`
4. **Deploy** - App will be live in minutes!

## Deployment on Hostinger Cloud

### SSH Access
```bash
ssh username@your_cloud_ip
```

### Setup on Server
```bash
cd /home/username
git clone https://github.com/edubeeportalx/edubee.git
cd edubee
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Run with PM2
```bash
npm install -g pm2
pm2 start "streamlit run app.py" --name "edubee"
pm2 startup
pm2 save
```

### Setup Nginx (Optional)
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:8501;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Project Structure

```
edubee/
├── app.py                 # Main Streamlit app
├── requirements.txt       # Python dependencies
├── README.md              # This file
├── data/
│   ├── course_data.py     # Course and PDF metadata
│   └── qa_data.py         # FAQ data
├── frontend/
│   └── pdfs/              # PDF files (6 subjects)
└── .streamlit/
    └── config.toml        # Streamlit configuration
```

## Contact & Support

- **Email:** edubeeportal@gmail.com
- **GitHub:** https://github.com/edubeeportalx/edubee

## License

All rights reserved. © 2026 EDUBEE PORTAL

## Contributing

Found a bug or want to suggest improvements? Open an issue on GitHub!
