# Corporate Finance Autopilot

This is a  project for the hackathon this weekend. It is an AI finance tool that pulls public company data, builds a quick financial model, and gives strategic business advice.

we wanted to keep it simple and defensible so it runs fast and doesn't break during judging.
<img width="1506" height="615" alt="image" src="https://github.com/user-attachments/assets/fd9d497f-ee9b-4ab7-81f3-108747ddb99b" />

## Tech Stack Used
* **Frontend:** NextJS, TailwindCSS, and Recharts
* **Backend:** Python FastAPI
* **Data:** `yfinance` library (No illegal scraping, just safe public APIs)
* **AI:** Google Gemini 1.5 Pro for the strategic advisory
* **Infrastructure:** Docker

## How to Run It
Everything is containerized so it is super easy to run. You just need Docker installed on your machine.

1. Clone this repo.
2. Create a `.env` file in the `backend/` folder and add your API key like this: `GOOGLE_API_KEY=your_key_here`
3. Open your terminal in the root folder and run:
   `docker-compose up --build`
4. Go to `http://localhost:3000` in your browser.
