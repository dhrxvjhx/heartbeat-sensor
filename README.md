# 💓 heartbeat-sensor

A tiny Express relay that carries live heart-rate readings from an ESP32 + MAX30102 sensor to **[Fear Therapy VR](https://github.com/dhrxvjhx/Fear-Therapy)**.

| Method | Route | Body / response |
|---|---|---|
| `POST` | `/heartbeat` | `{ "bpm": 92 }` sent by the ESP32 |
| `GET` | `/heartbeat` | `{ "bpm": 92 }`, polled by Unity |

```bash
npm install
npm start            # listens on PORT or 3000
```

It keeps only the latest reading in memory, with no database or auth. That's enough for a live demo on a local network.
