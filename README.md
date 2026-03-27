# 🌦️ SkyCast - Real-Time Weather Application

**SkyCast** is a real-time weather application built using **Flutter (frontend)** and **Python (backend)**. It provides accurate and up-to-date weather information with a clean and responsive user interface.

---

## 🚀 Features

* 🌍 **Real-Time Weather Data**
  Fetch live weather updates for any city

* 🔎 **City Search**
  Search weather by city name

* 🌡️ **Detailed Weather Info**

  * Temperature
  * Humidity
  * Wind Speed
  * Weather Conditions

* 📅 **Weather Forecast**
  View upcoming weather predictions

* ⚡ **Fast API Response**
  Backend handles optimized data processing

* 🎨 **Modern UI**
  Clean and responsive design using Flutter

---

## 🛠️ Tech Stack

### 🎨 Frontend

* Flutter
* Dart

### ⚙️ Backend

* Python
* FastAPI / Flask

### 🌐 API

* OpenWeatherMap API (or any weather API)

---

## 🧠 How It Works

* User enters a city name in the Flutter app
* Frontend sends request to Python backend
* Backend fetches data from weather API
* Processes and returns structured JSON
* UI displays weather details in real-time

---

## 📂 Project Structure

```bash
SkyCast/
│
├── frontend/          # Flutter app
│   ├── lib/
│   └── pubspec.yaml
│
├── backend/           # Python API
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

---

## ⚙️ Getting Started

### ✅ Prerequisites

* Flutter installed
* Python installed
* API key from weather provider

---

## 📥 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Saksham-Gupta077/SkyCast.git
```

---

## ▶️ Run Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

---

## ▶️ Run Frontend

```bash
cd frontend
flutter pub get
flutter run
```

---

## 🌐 API Configuration

* Add your API key in backend file:

```python
API_KEY = "your_api_key_here"
```

---

## 🔮 Future Improvements

* 📍 Location-based weather (GPS)
* 🌙 Dark mode support
* 💾 Save favorite cities
* ☁️ Deploy backend to cloud
* 📱 Publish app (Play Store)

---

## 🎯 Conclusion

SkyCast demonstrates how a full-stack weather application can be built using **Flutter and Python**, combining real-time data, smooth UI, and efficient backend processing.

---

## 👨‍💻 Author

**Saksham Gupta**
GitHub: https://github.com/Saksham-Gupta077

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
