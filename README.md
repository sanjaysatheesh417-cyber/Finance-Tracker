# Finance Tracker
*An interactive web application to track revenue and expenditure, set budgets for every month for 
each type of expense and know a informative summary of expenditure for each category every month.*

# Tech Stack
- Python
- FastApi for api
- Pytest for backend testing
- Postgresql for database
- Alembic for database migrations
- Javascript for api fetching
- React & Vite for frontend
- CSS and HTML for styling
- vitest for frontend testing
- Docker for containerisation
- Railway, Neon and Vercel for deployment

# Features
- Adding your daily transactions with its date, category, description and amount.
- saving information per user using authentication.
- adding the saved transactions to user defined categories
- creating user specific categories.
- creating budgets for each category.
- seeing live reports of spending for each category vs budgets
- tokenization for each user login with expiry time.

# How It Was Made
I made this project as a step to learn React ,for my last project used CSS, HTML and JavaScript but 
i chose React for this project to move forward in frontend development, i added all necessary routes and endpoints using standard FASTAPI and debugged using swagger docs. I then connected each api url to the frontend and gave each a ui element and form. Throughout the process i used docker for ease of running the frontend and backend together and testing them in localhost. I also have created tests for all possible user interactions in backend and frontend with a sample sqlite database. I also used codex to guide me through the project and for suggestions and improvement. I used it to set up my docker and frontend environments too.

# How to Run the project
## prerequisites
- Docker
- Docker Compose

## configuration
copy the contents of .env.example and edit their values with your values.

## start the application
open a terminal in the project folder:\
from the project root, run:
```bash
docker compose up --build
```
frontend is available at "http://localhost:5173" and backend will be available at "http://localhost:8007" if you are using the default ports that i have setup.

# [Demo Link](https://finance-tracker-san-a9b1.vercel.app/)

# A Few Snaps
![login page](frontend/public/Screenshot%202026-12-06%20150734.png)
![home page](frontend/public/Screenshot%202026-12-06%20150757.png)
![home page](frontend/public/Screenshot%202026-12-06%20150812.png)
![home page](frontend/public/Screenshot%202026-12-06%20150823.png)
![home page](frontend/public/Screenshot%202026-12-06%20150836.png)

# Testing Credentials
- username: sanjays12
- password: Financetracker#2007

# AI disclosure
I have used codex for setting up environment for docker and react, i also used it to ask for suggestions, improvements, necessary tests to be created and to guide me through the project and help me with errors during running the program by pasting the contents of terminals and to help me deploy the project while helping me with fixing the errors.