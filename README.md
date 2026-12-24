# Personal Finance Tracker

A Django app for recording income and expenses.

## Features

- Register and sign in
- Add, edit, and delete transactions
- Create categories
- View dashboard totals and expense summaries
- View notifications and update profile details
- Change your password
- Contact and help pages

## Requirements

- Python 3.11
- Git

## Setup

Clone the repository and enter the project folder:

```sh
git clone https://github.com/rajpaladiya2004/Personal-Finance-Tracker.git
cd Personal-Finance-Tracker
```

Create a virtual environment with Python 3.11:

```sh
python -m venv .venv
```

Activate it in the shell you are using:

**Windows PowerShell**

```powershell
.\.venv\Scripts\Activate.ps1
```

**Windows Git Bash**

```sh
source .venv/Scripts/activate
```

**macOS or Linux**

```sh
source .venv/bin/activate
```

Install the dependencies:

```sh
python -m pip install -r requirements.txt
```

Copy the example environment file to `.env`:

```powershell
Copy-Item .env.example .env
```

In Git Bash, macOS, or Linux, use:

```sh
cp .env.example .env
```

Generate a local secret key:

```sh
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Replace the `SECRET_KEY` placeholder in `.env` with the generated value. Keep `.env` private; it is ignored by Git.

Apply migrations, run the tests, and start the development server:

```sh
python manage.py migrate
python manage.py test
python manage.py runserver
```

Open <http://127.0.0.1:8000/> in your browser.
