# Global Trade Assignment

A comprehensive application for analyzing and managing global trade data, providing insights into international commerce patterns, tariffs, and market trends.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Setup](#setup)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- Real-time global trade data analysis
- Interactive dashboards and visualizations
- Trade statistics and trend analysis
- Country-wise trade metrics
- Tariff and import/export data tracking
- Data filtering and search capabilities
- Export reports in multiple formats

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/) *(if backend uses Python)*
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Atharv-14-ai/Global_Trade_Assignment.git
cd Global_Trade_Assignment
cd task-manager
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies (if applicable)

```bash
# For Python backend
pip install -r requirements.txt

# For Node.js backend
cd backend
npm install
cd ..
```

### 4. Install Additional Tools (Optional)

```bash
npm install -g nodemon
npm install -g concurrently
```

## ⚙️ Setup

### Frontend Setup

1. **Navigate to the project directory:**
   ```bash
   cd Global_Trade_Assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_ENV=development
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

### Backend Setup (if applicable)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (Python):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create a `.env` file** in the backend directory:
   ```env
   FLASK_ENV=development
   FLASK_APP=app.py
   DATABASE_URL=sqlite:///trade_data.db
   SECRET_KEY=your-secret-key-here
   ```

5. **Initialize the database:**
   ```bash
   python manage.py db init
   python manage.py db migrate
   python manage.py db upgrade
   ```

6. **Start the backend server:**
   ```bash
   python app.py
   ```
   The API will run on `http://localhost:5000`

## 📖 Usage

### Running the Application

**Development Mode:**
```bash
npm start
```

**Production Build:**
```bash
npm run build
```

**Run Tests:**
```bash
npm test
```

**Run Linter:**
```bash
npm run lint
```

### Running Frontend and Backend Concurrently

```bash
npm run dev
```

### Accessing the Application

1. Open your browser
2. Navigate to `http://localhost:3000`
3. Login with your credentials
4. Explore dashboards and trade data

## 📁 Project Structure

```
Global_Trade_Assignment/
├── public/                    # Static files
│   ├── index.html
│   └── favicon.ico
├── src/                       # Source code
│   ├── components/            # React components
│   ├── pages/                 # Page components
│   ├── services/              # API services
│   ├── utils/                 # Utility functions
│   ├── styles/                # CSS/SCSS files
│   ├── App.js
│   └── index.js
├── backend/                   # Backend code (if applicable)
│   ├── app.py
│   ├── requirements.txt
│   ├── models/
│   ├── routes/
│   └── config.py
├── .env.example               # Example environment variables
├── .gitignore
├── package.json
├── README.md
└── LICENSE
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Frontend
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
REACT_APP_DEBUG=true

# Backend
FLASK_ENV=development
DATABASE_URL=sqlite:///trade_data.db
SECRET_KEY=your-secret-key
JWT_SECRET=your-jwt-secret
```

### Database Configuration

Update the database connection string in your `.env` file:

```env
# SQLite
DATABASE_URL=sqlite:///trade_data.db

# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/trade_db

# MySQL
DATABASE_URL=mysql+pymysql://user:password@localhost/trade_db
```

## 🐛 Common Issues & Solutions

### Port Already in Use

```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Database Connection Issues

- Ensure your database service is running
- Check database URL in `.env` file
- Verify credentials are correct

## 📝 Scripts

- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run dev` - Run frontend and backend concurrently
- `npm run eject` - Eject from Create React App (irreversible)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Atharv-14-ai**

- GitHub: [@Atharv-14-ai](https://github.com/Atharv-14-ai)

## 📞 Support

For issues and questions:
- Open an [Issue](https://github.com/Atharv-14-ai/Global_Trade_Assignment/issues)
- Check [Discussions](https://github.com/Atharv-14-ai/Global_Trade_Assignment/discussions)

## 🔗 Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [REST API Best Practices](https://restfulapi.net/)

---

**Last Updated:** 2024