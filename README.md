# NeuroScan: AI-Powered Brain Tumor Detection 🧠

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.15+-FF6F00?style=for-the-badge&logo=tensorflow)](https://www.tensorflow.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0+-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)

NeuroScan is a state-of-the-art medical imaging platform that leverages deep learning to detect and classify brain tumors from MRI scans. Using a fine-tuned **ResNet50V2** architecture, the system provides clinical-grade analysis for Gliomas, Meningiomas, and Pituitary tumors with a claimed accuracy of **99.2%**.

## 🚀 Features

- **Automated MRI Analysis**: Upload MRI scans and get instant classification.
- **Deep Learning Core**: Powered by ResNet50V2 for high-precision feature extraction.
- **Interactive Dashboard**: Track analysis history and manage patient profiles.
- **Detailed Medical Insights**: Comprehensive information about detected tumor types, symptoms, and treatments.
- **Secure & Robust**: Built with modern web standards and secure authentication.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend
- **Framework**: FastAPI (Python)
- **AI Model**: TensorFlow / Keras (ResNet50V2)
- **Image Processing**: OpenCV / NumPy

### Database
- **Primary DB**: MongoDB (Mongoose for ODM)
- **Auth**: NextAuth.js

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Python](https://www.python.org/) (3.9 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or on Atlas)

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Dhanish-AI/Brain_Tumor_Detection_using_ResNet50V2.git
cd Brain_Tumor_Detection_using_ResNet50V2
```

### 2. Backend Setup (FastAPI)
```bash
cd backend
# Create a virtual environment
python -m venv venv
# Activate virtual environment
# On Windows:
.\venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn tensorflow opencv-python numpy python-multipart
```

### 3. Frontend Setup (Next.js)
```bash
cd ../frontend
# Install npm packages
npm install
```

### 4. Environment Variables
Create a `.env.local` file in the `frontend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/braintumor_db
NEXTAUTH_SECRET=your_secret_key_here
FASTAPI_URL=http://localhost:8000
```

---

## 🏃 How to Run

### Start the Backend
From the `backend` directory:
```bash
uvicorn main:app --reload
```

### Start the Frontend
From the `frontend` directory:
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

---

## 📂 Project Structure

```text
braintumordetection/
├── backend/                # FastAPI Application
│   ├── venv/               # Python Virtual Environment
│   ├── main.py             # Entry point for FastAPI
│   ├── model_loader.py     # Model loading logic
│   └── preprocessing.py     # Image preprocessing pipeline
├── frontend/               # Next.js Application
│   ├── src/
│   │   ├── app/            # Routes and Pages
│   │   ├── components/     # UI Components
│   │   ├── lib/            # Utilities and Constants
│   │   └── models/         # Mongoose Schemas
│   └── public/             # Static Assets
└── mongodb_data/           # Local Database Storage (Ignored by Git)
```

---

## 🛡️ License
This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributors
- **Dhanish AI** - [GitHub Profile](https://github.com/Dhanish-AI)

---

> [!IMPORTANT]
> This tool is intended for research purposes and to assist medical professionals. It should not be used as a standalone diagnostic tool for clinical decisions.
