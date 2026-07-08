# 🔍 A&M - Modern GitHub Search Tool

A&M is a sleek, modern, and lightning-fast web application that allows users to search for GitHub repositories with customizable results. The application relies on a high-performance Flask API backend and a clean, minimalist frontend built using core web technologies (HTML5 / CSS3 / JavaScript).

![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)
![Flask](https://shields.io)
![Python 3.9](https://shields.io)

---

## ✨ Features

- **Modern UI/UX:** Eye-comfort Dark Mode user interface, inspired by professional and modern dashboards.
- **Customizable Search Depth:** Easily adjust the maximum number of results directly from the user interface.
- **Real-time Integration:** Secure and direct communication with the official GitHub API using the `PyGithub` library.
- **Robust Error Handling:** Strict validation of incoming JSON data and complete cross-library compatibility to prevent unexpected crashes.

---

## 🛠️ Project Structure

```text
├── backend/
│   ├── github_tool.py      # Core logic and GitHub API communication
│   ├── app.py              # Flask server and REST API endpoints
│   ├── .env                # Environment files (contains your GitHub Token)
│   └── requirements.txt    # Python project dependencies
│
└── frontend/
    ├── index.html          # Main interface structure and layout
    ├── style.css           # Premium minimalist styling
    └── app.js              # Fetch requests handling and dynamic DOM updates
```

---

## 🚀 Getting Started

### 1. Backend Setup (Flask)

Navigate to the backend directory and ensure you are using a **Python 3.9** environment.

```bash
# Clone the repository
git clone https://github.com
cd A-M/backend

# Activate your Anaconda environment
conda activate tf-gpu

# Install required packages (with a compatible Werkzeug version lock)
conda install -c conda-forge pygithub flask "werkzeug<3.0.0" python-dotenv
# Or using pip: pip install pygithub flask "werkzeug<3.0.0" python-dotenv
```

Create a file named `.env` inside the `backend/` root directory and add your personal access token:
```env
GITHUB_TOKEN=your_github_personal_access_token_here
```

Start your local Flask development server:
```bash
python app.py
```
*The backend is now serving live at: `http://127.0.0.1:5000`*

### 2. Frontend Setup (HTML/CSS/JS)

Since the frontend is built using standard web technologies, no installation or compilation step is needed.

1. Navigate to the `frontend/` directory.
2. Open `index.html` directly in any web browser (or use an extension like VS Code's **Live Server**).

---

## 🔌 API Documentation

### Search GitHub Repositories
* **Endpoint:** `/github_search`
* **Method:** `POST`
* **Content-Type:** `application/json`

**Request Body Example:**
```json
{
  "search_query": "machine learning",
  "max_num": 5
}
```

**Success Response Example (200 OK):**
```json
[
  {
    "name": "awesome-machine-learning",
    "description": "A curated list of awesome machine learning frameworks, libraries and software.",
    "stars": 62400,
    "forks": 14100,
    "url": "https://github.com",
    "language": "Python"
  }
]
```

---

## 🤝 Contributing

Contributions are always welcome to help improve the application!
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.


