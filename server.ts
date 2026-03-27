import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Helper to map WMO weather codes to readable conditions
  const getWeatherCondition = (code: number) => {
    if (code === 0) return { text: "Clear sky", type: "clear" };
    if (code === 1 || code === 2 || code === 3) return { text: "Partly cloudy", type: "clouds" };
    if (code === 45 || code === 48) return { text: "Fog", type: "fog" };
    if (code >= 51 && code <= 55) return { text: "Drizzle", type: "drizzle" };
    if (code >= 61 && code <= 65) return { text: "Rain", type: "rain" };
    if (code >= 71 && code <= 77) return { text: "Snow", type: "snow" };
    if (code >= 80 && code <= 82) return { text: "Rain showers", type: "rain" };
    if (code >= 85 && code <= 86) return { text: "Snow showers", type: "snow" };
    if (code >= 95 && code <= 99) return { text: "Thunderstorm", type: "thunderstorm" };
    return { text: "Unknown", type: "unknown" };
  };

  // API Routes
  app.get("/api/weather", async (req, res) => {
    const city = req.query.city as string;
    const lat = req.query.lat as string;
    const lon = req.query.lon as string;

    try {
      let latitude = lat;
      let longitude = lon;
      let locationName = "Current Location";
      let country = "";

      // If city is provided, geocode it first
      if (city) {
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
            city
          )}&format=json&limit=1`,
          { headers: { 'User-Agent': 'AI-Studio-Weather-App/1.0' } }
        );
        const geoData = await geoRes.json();
        
        if (!geoData || geoData.length === 0) {
          return res.status(404).json({ error: "City not found. Please try a more specific location." });
        }
        
        latitude = geoData[0].lat;
        longitude = geoData[0].lon;
        
        // Extract a clean name from display_name (usually the first part before the comma)
        const displayNameParts = geoData[0].display_name.split(',');
        locationName = displayNameParts[0].trim();
        
        // Try to get country from the last part
        if (displayNameParts.length > 1) {
          country = displayNameParts[displayNameParts.length - 1].trim();
        }
      } else if (!lat || !lon) {
        return res.status(400).json({ error: "City or coordinates are required" });
      } else {
        // Reverse geocode if only coords are provided
        const revGeoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        if (revGeoRes.ok) {
          const revGeoData = await revGeoRes.json();
          locationName = revGeoData.city || revGeoData.locality || "Current Location";
          country = revGeoData.countryName || "";
        }
      }

      // Fetch Weather Data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      
      if (!weatherRes.ok) {
        throw new Error("Failed to fetch weather data");
      }
      
      const weatherData = await weatherRes.json();

      // Process and structure the response
      const response = {
        location: {
          name: locationName,
          country: country,
        },
        current: {
          temp: Math.round(weatherData.current.temperature_2m),
          feels_like: Math.round(weatherData.current.apparent_temperature),
          humidity: Math.round(weatherData.current.relative_humidity_2m),
          wind_speed: Math.round(weatherData.current.wind_speed_10m),
          pressure: Math.round(weatherData.current.surface_pressure),
          is_day: weatherData.current.is_day === 1,
          condition: getWeatherCondition(weatherData.current.weather_code),
        },
        forecast: weatherData.daily.time.map((time: string, index: number) => ({
          date: time,
          max_temp: Math.round(weatherData.daily.temperature_2m_max[index]),
          min_temp: Math.round(weatherData.daily.temperature_2m_min[index]),
          condition: getWeatherCondition(weatherData.daily.weather_code[index]),
        })).slice(0, 7) // 7-day forecast
      };

      res.json(response);
    } catch (error) {
      console.error("Weather API Error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
