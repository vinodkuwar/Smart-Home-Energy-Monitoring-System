<div align="center">

# ⚡ Smart Home Energy Monitoring System

**An ESP32-based IoT energy monitoring simulation featuring real-time MQTT telemetry over EMQX and a live HTML5/Canvas web dashboard.**

[![Microcontroller](https://img.shields.io/badge/Microcontroller-ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white)](https://www.espressif.com/)
[![PlatformIO](https://img.shields.io/badge/Build-PlatformIO-F5822A?style=for-the-badge&logo=platformio&logoColor=white)](https://platformio.org/)
[![Wokwi](https://img.shields.io/badge/Simulator-Wokwi-4B32C3?style=for-the-badge)](https://wokwi.com/)
[![MQTT](https://img.shields.io/badge/Protocol-MQTT%20%2F%20WSS-660066?style=for-the-badge&logo=eclipse-mosquitto&logoColor=white)](https://mqtt.org/)
[![EMQX](https://img.shields.io/badge/Broker-EMQX%20Public-00B173?style=for-the-badge)](https://www.emqx.io/)
[![Frontend](https://img.shields.io/badge/Dashboard-HTML5%20%7C%20CSS3%20%7C%20JS-38BDF8?style=for-the-badge&logo=javascript&logoColor=white)](#-real-time-web-dashboard)

</div>

---

## 📑 Table of Contents

- [1. Project Overview](#-1-project-overview)
- [2. Project Objectives](#-2-project-objectives)
- [3. Key Features](#-3-key-features)
- [4. Technologies Used](#-4-technologies-used)
- [5. Hardware and Software Requirements](#-5-hardware-and-software-requirements)
- [6. System Architecture](#-6-system-architecture)
- [7. Working Principle](#-7-working-principle)
- [8. ESP32 Pin Configuration](#-8-esp32-pin-configuration)
- [9. MQTT Communication Details](#-9-mqtt-communication-details)
- [10. Real-Time Web Dashboard](#-10-real-time-web-dashboard)
- [11. Project Screenshots](#-11-project-screenshots)
- [12. Wokwi Simulation Instructions](#-12-wokwi-simulation-instructions)
- [13. Installation and Setup Instructions](#-13-installation-and-setup-instructions)
- [14. How to Run the Project](#-14-how-to-run-the-project)
- [15. Sample Output](#-15-sample-output)
- [16. Project Folder Structure](#-16-project-folder-structure)
- [17. Applications and Use Cases](#-17-applications-and-use-cases)
- [18. Future Improvements](#-18-future-improvements)
- [19. Author Information](#-19-author-information)
- [20. Acknowledgements](#-20-acknowledgements)

---

## 🌐 1. Project Overview

The **Smart Home Energy Monitoring System** is a simulation-based IoT project built with an **ESP32** microcontroller, **Wokwi Simulator**, **MQTT** messaging via the **EMQX public broker**, and a **real-time web dashboard** built with **HTML, CSS, and JavaScript**.

In this project, two potentiometers connected to the ESP32 analog-to-digital converter (ADC) pins simulate household voltage and current inputs. The ESP32 calculates instantaneous power and cumulative energy consumption, formats the readings into JSON payloads, and publishes them every 2 seconds to an MQTT topic. A browser-based dashboard subscribes to the same topic over Secure WebSockets (`wss://`) and renders live metric cards alongside a real-time power trend chart.

> [!WARNING]
> **Simulation & Safety Notice:** The readings in this project are **simulated values** generated from Wokwi potentiometers and are **not** calibrated real household energy measurements. Apparent power (`voltage × current`) is used for demonstration purposes and is not certified true power. **Never connect mains electricity directly to an ESP32.**

---

## 🎯 2. Project Objectives

- Demonstrate end-to-end IoT telemetry from an ESP32 microcontroller to a live browser dashboard.
- Simulate variable electrical load conditions (voltage and current) safely using Wokwi potentiometers.
- Compute real-time power (`W`) and cumulative energy (`Wh`) from 12-bit ADC readings.
- Implement lightweight publish/subscribe communication using MQTT (`PubSubClient` on ESP32 and `MQTT.js` in the browser).
- Visualize live telemetry with responsive metric cards and an HTML5 `<canvas>` line chart without requiring a dedicated backend server.

---

## ✨ 3. Key Features

- **Simulated Dual-Channel Sensing:** Reads independent voltage (`GPIO 34`) and current (`GPIO 35`) analog inputs at 12-bit ADC resolution (`0–4095`).
- **Real-Time Energy Calculation:** Computes instantaneous power (`W`) and integrates energy over elapsed time in watt-hours (`Wh`).
- **MQTT Telemetry Publishing:** Publishes retained JSON payloads every `2000 ms` to `college-demo/smart-home-energy/node01` via `broker.emqx.io`.
- **Live Web Dashboard:** Displays Voltage (`V`), Current (`A`), Power (`W`), and Energy (`Wh`) cards with automatic MQTT reconnection handling.
- **Live Power Trend Chart:** Plots the most recent 40 power readings dynamically on an HTML5 `<canvas>` chart.
- **Zero-Hardware Prototyping:** Fully runnable in VS Code with PlatformIO and the Wokwi Simulator.

---

## 🛠️ 4. Technologies Used

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Microcontroller** | ESP32 (`esp32dev` / DevKitC v4) | Reads ADC inputs, computes metrics, publishes MQTT data |
| **Firmware Framework** | Arduino Framework (`espressif32`) | Embedded C++ firmware in `src/main.cpp` |
| **Build System** | PlatformIO | Dependency management and firmware compilation |
| **Simulation** | Wokwi Simulator | Virtual ESP32 circuit and potentiometer simulation |
| **Messaging Protocol** | MQTT (`PubSubClient` & `MQTT.js`) | Publish/subscribe telemetry transport |
| **MQTT Broker** | EMQX Public Broker (`broker.emqx.io`) | Cloud message routing (TCP `1883` & WSS `8084`) |
| **Web Frontend** | HTML5, CSS3, JavaScript (Canvas API) | Real-time responsive monitoring dashboard |
| **IDE & Tools** | Visual Studio Code, Live Server | Development, simulation, and local dashboard hosting |

---

## 📋 5. Hardware and Software Requirements

### Virtual / Simulated Hardware (Wokwi)
- **ESP32 DevKitC v4** (`board-esp32-devkit-c-v4`)
- **2× Potentiometers** (`wokwi-potentiometer`) simulating Voltage and Current sensors
- **Virtual Wi-Fi Network** (`Wokwi-GUEST`)

### Software Requirements
- **Visual Studio Code**
- **PlatformIO IDE** extension for VS Code
- **Wokwi Simulator** extension for VS Code (or Wokwi web simulator)
- **Live Server** extension for VS Code (to serve `dashboard/index.html`)
- **Modern Web Browser** (Chrome, Edge, Firefox) with internet access to reach `broker.emqx.io` and load `MQTT.js`

---

## 🏗️ 6. System Architecture

The system follows a decoupled IoT publish/subscribe architecture where the ESP32 acts as the telemetry publisher and the web dashboard acts as the subscriber via the EMQX public broker.

```mermaid
flowchart LR
    V["Voltage Potentiometer\n(GPIO 34)"] --> ESP["ESP32 DevKitC v4\n(Wokwi Simulation)"]
    C["Current Potentiometer\n(GPIO 35)"] --> ESP
    ESP -- "Wi-Fi (Wokwi-GUEST)\nMQTT TCP :1883\nJSON every 2s" --> EMQX["EMQX Public Broker\nbroker.emqx.io\nTopic: college-demo/smart-home-energy/node01"]
    EMQX -- "MQTT over WSS :8084\nLive Telemetry" --> DASH["Web Dashboard\nHTML / CSS / JS + Canvas"]
```

---

## ⚙️ 7. Working Principle

1. **Initialization:** On startup (`setup()`), the ESP32 initializes Serial communication at `115200` baud, configures 12-bit ADC resolution (`analogReadResolution(12)`), connects to `Wokwi-GUEST` Wi-Fi, and configures the MQTT client for `broker.emqx.io:1883`.
2. **Analog Sampling:** In `loop()`, the ESP32 reads raw 12-bit ADC values (`0–4095`) from `GPIO 34` (voltage) and `GPIO 35` (current).
3. **Scaling & Computation:**
   - **Simulated Voltage:** `voltage = (rawVoltage / 4095.0) * 300.0` (range: `0.00 V – 300.00 V`)
   - **Simulated Current:** `current = (rawCurrent / 4095.0) * 20.0` (range: `0.00 A – 20.00 A`)
   - **Instantaneous Power:** `power = voltage * current` (in Watts, `W`)
   - **Cumulative Energy:** `energyWh += power * ((now - lastEnergyUpdate) / 3600000.0)` (in Watt-hours, `Wh`)
4. **Telemetry Publishing:** Every `2000 ms`, the ESP32 formats the values into a JSON string and publishes it to `college-demo/smart-home-energy/node01` with the `retain` flag enabled, while also printing the JSON to the Serial Monitor.
5. **Dashboard Visualization:** The web dashboard connects to `wss://broker.emqx.io:8084/mqtt` using `MQTT.js`, subscribes to the topic, parses incoming JSON messages, updates the four metric cards, and appends the power reading to a 40-point rolling `<canvas>` line chart.

---

## 📌 8. ESP32 Pin Configuration

Defined in [`diagram.json`](diagram.json) and [`src/main.cpp`](src/main.cpp):

| Component | Component Pin | ESP32 Pin | Wire Color | Function |
| :--- | :--- | :--- | :--- | :--- |
| **Voltage Potentiometer** | `VCC` | `3V3` | Red | 3.3V power supply |
| **Voltage Potentiometer** | `GND` | `GND.1` | Black | Ground reference |
| **Voltage Potentiometer** | `SIG` | `GPIO 34` | Green | Analog voltage input (`voltagePin`) |
| **Current Potentiometer** | `VCC` | `3V3` | Red | 3.3V power supply |
| **Current Potentiometer** | `GND` | `GND.1` | Black | Ground reference |
| **Current Potentiometer** | `SIG` | `GPIO 35` | Green | Analog current input (`currentPin`) |

---

## 📡 9. MQTT Communication Details

| Parameter | ESP32 Firmware (`src/main.cpp`) | Web Dashboard (`dashboard/app.js`) |
| :--- | :--- | :--- |
| **Broker Host** | `broker.emqx.io` | `wss://broker.emqx.io:8084/mqtt` |
| **Port / Protocol** | `1883` (MQTT over TCP) | `8084` (MQTT over Secure WebSockets) |
| **Topic** | `college-demo/smart-home-energy/node01` | `college-demo/smart-home-energy/node01` |
| **Client ID** | `ESP32_Energy_Node01` | `dashboard_node01_<random_hex>` |
| **Publish Interval** | `2000 ms` (2 seconds) | Subscribes to live updates |
| **Retained Message** | `true` | Receives latest retained state on connect |

### JSON Payload Schema

```json
{
  "voltage": 64.54,
  "current": 3.78,
  "power": 243.67,
  "energy": 50.4465
}
```

---

## 📊 10. Real-Time Web Dashboard

The web dashboard is located in the [`dashboard/`](dashboard/) directory and requires no build step:

- **[`dashboard/index.html`](dashboard/index.html):** Semantic layout featuring a connection status pill, four telemetry cards (Voltage, Current, Power, Energy), a `<canvas id="powerChart">` section, and a Device Information panel. Loads `MQTT.js` via CDN (`https://unpkg.com/mqtt/dist/mqtt.min.js`).
- **[`dashboard/app.js`](dashboard/app.js):** Connects to EMQX over WSS, validates incoming JSON telemetry (`Number.isFinite`), updates DOM values with fixed precision (`toFixed(2)` for V/A/W and `toFixed(4)` for Wh), maintains a 40-sample `powerHistory` buffer, and draws the grid and line graph using the 2D Canvas API.
- **[`dashboard/style.css`](dashboard/style.css):** Dark-themed responsive UI (`#101827` background, `#1c293c` cards) with mobile breakpoints at `600px` and `360px`.

---

## 📸 11. Project Screenshots

### Wokwi Circuit Simulation & Serial Monitor Output

<p align="center">
  <img src="docs/images/wokwi-simulation.png" alt="Wokwi ESP32 Circuit Simulation and Serial Monitor" width="90%">
</p>
<p align="center"><em>Figure 1: Wokwi simulation showing the ESP32 DevKitC v4 wired to two potentiometers (GPIO 34 & GPIO 35) and the Serial Monitor streaming JSON telemetry.</em></p>

---

### Real-Time Web Dashboard (Idle & Active Monitoring)

<p align="center">
  <img src="docs/images/dashboard.png" alt="Smart Home Energy Monitoring Web Dashboard" width="90%">
</p>
<p align="center"><em>Figure 2: Web dashboard connected to EMQX MQTT broker, showing live status, metric cards, power chart, and browser DevTools telemetry logs.</em></p>

<p align="center">
  <img src="docs/images/monitoring-output.png" alt="Live Energy Monitoring Output on Dashboard" width="90%">
</p>
<p align="center"><em>Figure 3: Active telemetry state displaying 64.54 V, 3.78 A, 243.67 W, and 50.4465 Wh with real-time chart updates.</em></p>

---

### High-Load Simulation & Corresponding Dashboard Response

<p align="center">
  <img src="Screenshots/Screenshot%20(806).png" alt="Wokwi High Load Simulation" width="90%">
</p>
<p align="center"><em>Figure 4: Wokwi simulation under high-load potentiometer settings (265.71 V, 17.03 A, 4525.25 W) logged on the Serial Monitor.</em></p>

<p align="center">
  <img src="Screenshots/Screenshot%20(807).png" alt="Dashboard High Load Response" width="90%">
</p>
<p align="center"><em>Figure 5: Web dashboard reflecting the high-load MQTT payload (265.71 V, 17.03 A, 4525.25 W, 57.3487 Wh) and the corresponding spike on the Live Power Monitoring chart.</em></p>

---

## 🧪 12. Wokwi Simulation Instructions

1. Ensure the **Wokwi Simulator** extension is installed in VS Code and the project firmware is built (`pio run`) so `.pio/build/esp32dev/firmware.bin` and `.pio/build/esp32dev/firmware.elf` exist (referenced by [`wokwi.toml`](wokwi.toml)).
2. Open the Command Palette in VS Code with `Ctrl + Shift + P`.
3. Run **`Wokwi: Start Simulator`**.
4. Once the simulation starts, the ESP32 connects to `Wokwi-GUEST` and `broker.emqx.io`.
5. Click and drag the two potentiometers in the Wokwi diagram to vary simulated Voltage (`0–300 V`) and Current (`0–20 A`) and watch the JSON output update every 2 seconds in the Serial Monitor.

---

## 🔧 13. Installation and Setup Instructions

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/vinodkuwar/Smart-Home-Energy-Monitoring-System.git
   cd Smart-Home-Energy-Monitoring-System
   ```

2. **Open in VS Code:**
   Open the cloned repository folder in Visual Studio Code.

3. **Install VS Code Extensions:**
   - **PlatformIO IDE**
   - **Wokwi Simulator**
   - **Live Server** (by Ritwick Dey)

4. **Build the ESP32 Firmware:**
   Open the PlatformIO terminal in VS Code and run:
   ```bash
   pio run
   ```
   PlatformIO will automatically install `knolleary/PubSubClient` as specified in [`platformio.ini`](platformio.ini) and compile `src/main.cpp`.

---

## ▶️ 14. How to Run the Project

1. **Build Firmware:** Run `pio run` in the PlatformIO terminal.
2. **Start Wokwi Simulation:** Press `Ctrl + Shift + P` and select **`Wokwi: Start Simulator`**. Confirm in the Serial Monitor that Wi-Fi and MQTT connect and JSON payloads are being printed.
3. **Launch the Web Dashboard:**
   - Right-click [`dashboard/index.html`](dashboard/index.html) in VS Code and select **Open with Live Server** (e.g., `http://127.0.0.1:5500/dashboard/index.html`).
   - Verify the status badge in the top-right changes to **MQTT Connected** / **Live Data Received**.
4. **Test Live Updates:** Adjust the Voltage and Current potentiometers in Wokwi and observe the dashboard cards and Live Power Monitoring chart update in real time.

---

## 📄 15. Sample Output

### ESP32 Serial Monitor Output
```text
Connecting to WiFi...
WiFi connected
Connecting to MQTT...connected
{"voltage":64.54,"current":3.78,"power":243.67,"energy":50.0345}
{"voltage":64.54,"current":3.78,"power":243.67,"energy":50.1718}
{"voltage":64.54,"current":3.78,"power":243.67,"energy":50.3092}
{"voltage":265.71,"current":17.03,"power":4525.25,"energy":52.3133}
```

### Browser Console Telemetry Output (`dashboard/app.js`)
```text
Smart Home Energy Dashboard initialized.
MQTT broker: wss://broker.emqx.io:8084/mqtt
MQTT topic: college-demo/smart-home-energy/node01
Connected to MQTT broker
Subscribed to: college-demo/smart-home-energy/node01
ESP32 telemetry: {voltage: 64.54, current: 3.78, power: 243.67, energy: 50.4465}
```

---

## 📁 16. Project Folder Structure

```text
Smart-Home-Energy-Monitoring-System/
├── dashboard/
│   ├── app.js                     # MQTT.js client, telemetry parser, and Canvas chart logic
│   ├── index.html                 # Dashboard UI layout and metric cards
│   └── style.css                  # Responsive dark-theme styling
├── docs/
│   └── images/
│       ├── dashboard.png          # Web dashboard screenshot
│       ├── monitoring-output.png  # Live monitoring output screenshot
│       └── wokwi-simulation.png   # Wokwi circuit and Serial Monitor screenshot
├── Screenshots/
│   ├── Screenshot (802).png       # Wokwi simulation capture
│   ├── Screenshot (803).png       # Dashboard idle capture
│   ├── Screenshot (804).png       # Wokwi mid-load capture
│   ├── Screenshot (805).png       # Dashboard mid-load capture
│   ├── Screenshot (806).png       # Wokwi high-load capture
│   └── Screenshot (807).png       # Dashboard high-load capture
├── src/
│   └── main.cpp                   # ESP32 firmware (ADC sampling, energy math, MQTT publish)
├── diagram.json                   # Wokwi circuit diagram (ESP32 + 2 potentiometers)
├── platformio.ini                 # PlatformIO configuration (esp32dev + PubSubClient)
├── wokwi.toml                     # Wokwi firmware/ELF path configuration
└── README.md                      # Project documentation
```

---

## 💡 17. Applications and Use Cases

- **Academic & IoT Learning:** Demonstrates ADC sampling, MQTT publish/subscribe architecture, and browser-based WebSocket telemetry.
- **Smart Home Prototyping:** Serves as a software and communication blueprint for residential energy monitoring dashboards.
- **Remote Telemetry Testing:** Validates MQTT payload parsing, reconnection logic, and real-time charting before deploying physical hardware.

---

## 🔮 18. Future Improvements

- Replace simulated potentiometers with isolated real-world voltage and current sensing hardware (e.g., ZMPT101B and ACS712 / SCT-013 with proper signal conditioning and isolation).
- Add persistent database storage (e.g., InfluxDB, Firebase, or PostgreSQL) for historical daily/monthly energy analytics.
- Implement user-configurable tariff rates to calculate estimated electricity cost alongside `Wh` / `kWh` usage.
- Add threshold-based overload alerts and notifications on the dashboard.
- Secure MQTT communication with TLS (`MQTTS`) on the ESP32 and username/password or token-based authentication on a private broker.

---

## 👨‍💻 19. Author Information

**Vinodkuwar**
- **GitHub:** [@vinodkuwar](https://github.com/vinodkuwar)
- **Repository:** [Smart-Home-Energy-Monitoring-System](https://github.com/vinodkuwar/Smart-Home-Energy-Monitoring-System)

---

## 🙏 20. Acknowledgements

- [Wokwi](https://wokwi.com/) for providing the browser/VS Code ESP32 hardware simulator.
- [EMQX](https://www.emqx.io/) for the public MQTT broker used for real-time telemetry testing.
- [PubSubClient](https://github.com/knolleary/pubsubclient) and [MQTT.js](https://github.com/mqttjs/MQTT.js) for MQTT client libraries.
- [PlatformIO](https://platformio.org/) for the embedded build and library management ecosystem.
