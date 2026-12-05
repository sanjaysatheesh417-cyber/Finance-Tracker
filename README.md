# Finance Tracker
*An interactive web application to track revenue and expenditure, set budgets for every month for 
each type of expense and know a informative summary of expenditure for each category every month.*

# Tech Stack
Python\
FastApi for api\
Pytest for backend testing\
Postgresql for database\
Alembic for database migrations\
Javascript for api fetching\
React & Vite for frontend\
CSS and HTML for styling\
vitest for frontend testing\
Docker for containerisation\
Vercel for deployment\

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
from the project root, run:\
```bash
docker compose up --build
```
frontend is available at "http://localhost:5173" and backend will be available at "http://localhost:8007" if you are using the default ports that i have setup.

