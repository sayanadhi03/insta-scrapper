## Insta Scrapper — Backend

A minimal Express backend that proxies a few Instagram-related endpoints via RapidAPI (instagram120). It exposes endpoints to fetch user info, posts and stories for a given username.

### What this is

- Small Node/Express server located in `index.js`.
- Uses RapidAPI (instagram120) and requires a RapidAPI key stored in an `.env` file as `YOUR_RAPIDAPI_KEY`.

### Requirements

- Node.js (14+ recommended)
- npm
- A RapidAPI key with access to `instagram120.p.rapidapi.com`

### Setup

1. Install dependencies:

```powershell
npm install
```

2. Create a `.env` file in the project root with your RapidAPI key. You can either create it manually or copy the provided example:

```powershell
# copy the example and open it for editing
Copy-Item .env.example .env
# then edit .env and replace the placeholder with your real key
# .env file contents (single line)
YOUR_RAPIDAPI_KEY=your_actual_rapidapi_key_here
```

Note: `.env` is listed in `.gitignore` to avoid accidentally committing secrets. An example file `.env.example` is included for convenience.

3. Start the server:

```powershell
node index.js
```

The server listens on port `5000` by default and will print `Server running on http://localhost:5000` when ready.

### Exposed endpoints

- `GET /` — health route, returns `Backend is running!`
- `GET /instagram/:username` — fetches Instagram user info via RapidAPI. (POST under the hood.)
- `GET /posts/:username?maxId=...` — fetches posts (supports optional `maxId` query param for pagination).
- `GET /stories/:username` — fetches stories.

Examples (PowerShell):

```powershell
# Health check
Invoke-RestMethod -Uri 'http://localhost:5000/' -Method GET

# Get user info
Invoke-RestMethod -Uri 'http://localhost:5000/instagram/instagram' -Method GET

# Get posts (with optional maxId)
Invoke-RestMethod -Uri 'http://localhost:5000/posts/instagram' -Method GET

# Get stories
Invoke-RestMethod -Uri 'http://localhost:5000/stories/instagram' -Method GET
```

### Important notes / troubleshooting

- If the server logs the error `YOUR_RAPIDAPI_KEY not found in environment variables`, create a `.env` file and set `YOUR_RAPIDAPI_KEY` as shown above.
- This project acts as a simple proxy. Ensure your RapidAPI key has the necessary quota and permissions.
- The endpoints call RapidAPI and may return RapidAPI-specific errors — check the server console output for details.

### License

MIT
