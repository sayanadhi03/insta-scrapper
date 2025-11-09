// index.js
require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// Check if API key is loaded
if (!process.env.YOUR_RAPIDAPI_KEY) {
  console.error(
    "❌ Error: YOUR_RAPIDAPI_KEY not found in environment variables"
  );
  console.log(
    "💡 Make sure you have a .env file with YOUR_RAPIDAPI_KEY=your_actual_key"
  );
  process.exit(1);
}

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Route: fetch Instagram user info from RapidAPI
app.get("/instagram/:username", async (req, res) => {
  const username = req.params.username;

  const options = {
    method: "POST",
    url: "https://instagram120.p.rapidapi.com/api/instagram/userInfo",
    headers: {
      "x-rapidapi-key": process.env.YOUR_RAPIDAPI_KEY, // 🔒 loaded from .env file
      "x-rapidapi-host": "instagram120.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    data: { username },
  };

  try {
    const response = await axios.request(options);
    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch user data" });
  }
});

// Route: fetch Instagram posts from RapidAPI
app.get("/posts/:username", (req, res) => {
  const username = req.params.username;
  const maxId = req.query.maxId || ""; // Optional query parameter for pagination

  const https = require("https");

  const options = {
    method: "POST",
    hostname: "instagram120.p.rapidapi.com",
    port: null,
    path: "/api/instagram/posts",
    headers: {
      "x-rapidapi-key": process.env.YOUR_RAPIDAPI_KEY, // 🔒 loaded from .env file
      "x-rapidapi-host": "instagram120.p.rapidapi.com",
      "Content-Type": "application/json",
    },
  };

  const httpsReq = https.request(options, function (apiRes) {
    const chunks = [];

    apiRes.on("data", function (chunk) {
      chunks.push(chunk);
    });

    apiRes.on("end", function () {
      try {
        const body = Buffer.concat(chunks);
        const data = JSON.parse(body.toString());
        res.json(data);
      } catch (error) {
        console.error("Error parsing response:", error);
        res.status(500).json({ error: "Failed to parse response data" });
      }
    });
  });

  httpsReq.on("error", function (error) {
    console.error("Request error:", error);
    res.status(500).json({ error: "Failed to fetch posts data" });
  });

  httpsReq.write(
    JSON.stringify({
      username: username,
      maxId: maxId,
    })
  );
  httpsReq.end();
});

// Route: fetch Instagram stories from RapidAPI
app.get("/stories/:username", (req, res) => {
  const username = req.params.username;

  const https = require("https");

  const options = {
    method: "POST",
    hostname: "instagram120.p.rapidapi.com",
    port: null,
    path: "/api/instagram/stories",
    headers: {
      "x-rapidapi-key": process.env.YOUR_RAPIDAPI_KEY, // 🔒 loaded from .env file
      "x-rapidapi-host": "instagram120.p.rapidapi.com",
      "Content-Type": "application/json",
    },
  };

  const httpsReq = https.request(options, function (apiRes) {
    const chunks = [];

    apiRes.on("data", function (chunk) {
      chunks.push(chunk);
    });

    apiRes.on("end", function () {
      try {
        const body = Buffer.concat(chunks);
        const data = JSON.parse(body.toString());
        res.json(data);
      } catch (error) {
        console.error("Error parsing response:", error);
        res.status(500).json({ error: "Failed to parse response data" });
      }
    });
  });

  httpsReq.on("error", function (error) {
    console.error("Request error:", error);
    res.status(500).json({ error: "Failed to fetch stories data" });
  });

  httpsReq.write(
    JSON.stringify({
      username: username,
    })
  );
  httpsReq.end();
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
