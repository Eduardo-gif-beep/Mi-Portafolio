# Personal Portfolio

Interactive personal portfolio built as a code editor and terminal-inspired experience.

The project presents my professional profile, technical skills, projects, experience, and contact information through an interactive developer-oriented interface.

## Features

* Interactive code editor-style interface
* About, Skills, Projects and Contact sections
* Contact form connected to a FastAPI backend
* Email notifications through SMTP
* Responsive design
* Terminal-inspired UI

## Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Vite
* Lucide React

### Backend

* Python
* FastAPI
* SMTP

## Project Structure

```text
portfolio/
├── backend/
│   ├── services/
│   │   └── email.py
│   ├── .env.example
│   ├── .gitignore
│   ├── main.py
│   └── requirements.txt
│
├── src/
│   ├── components/
│   │   ├── CodeEditor.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   └── Navbar.tsx
│   ├── data/
│   │   └── projects.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── package.json
└── vite.config.ts
```

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd portfolio
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure the backend

Create a virtual environment:

```bash
cd backend
python -m venv venv
```

Activate it:

```bash
source venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Create the environment file:

```bash
cp .env.example .env
```

Then configure the SMTP credentials in `.env`.

### 4. Run the backend

From the `backend` directory:

```bash
uvicorn main:app --reload
```

The API will be available at:

```text
http://localhost:8000
```

### 5. Run the frontend

From the project root:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Environment Variables

The backend requires the following environment variables:

```env
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
CONTACT_EMAIL=
```

Never commit the `.env` file or real credentials to the repository.

## Project Status

In development.

## Author

**Sixto Eduardo Amador**

Full Stack Developer

* Aguascalientes, Mexico
