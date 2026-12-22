
# Smart Home Energy Monitoring System

An ESP32-based simulated energy monitoring project designed to demonstrate smart home energy monitoring, MQTT communication, and dashboard visualization.

## 📸 Project Screenshots

### Dashboard
![Energy Monitoring Dashboard](docs/images/dashboard.png)

### ESP32 Simulation
![ESP32 Wokwi Simulation](docs/images/wokwi-simulation.png)

### Monitoring Output
![Monitoring Output](docs/images/monitoring-output.png)

*Replace these image paths with your actual screenshots.*

## 🚀 Project Overview

The Smart Home Energy Monitoring System is a simulation-based project that demonstrates how an ESP32 can be used in a smart home monitoring setup. It combines simulated sensor inputs, MQTT communication, and a web dashboard.

## ✨ Key Features

- ESP32-based energy monitoring demonstration.
- Simulated voltage and current inputs using potentiometers.
- MQTT topic-based communication.
- Web-based monitoring dashboard.
- Wokwi simulation support.
- PlatformIO build support.

## 🛠️ Technologies Used

- ESP32
- PlatformIO
- Arduino framework
- MQTT
- HTML, CSS and JavaScript
- Wokwi Simulator
- Visual Studio Code

## 📁 Project Structure

```text
Smart-Home-Energy-Monitoring-System/
│
├── dashboard/
│   └── index.html
│
├── docs/
│   └── images/
│       ├── dashboard.png
│       ├── wokwi-simulation.png
│       └── monitoring-output.png
│
├── platformio.ini
├── src/
├── include/
├── lib/
└── README.md
```

*This is an illustrative structure. Adjust it to match your actual repository.*

## ⚙️ Requirements

- Visual Studio Code
- PlatformIO extension
- Wokwi extension for VS Code
- ESP32 project configuration
- Live Server extension

## 🔧 Build Instructions

1. Clone this repository:

```bash
git clone https://github.com/vinodkuwar/Smart-Home-Energy-Monitoring-System.git
```

2. Open the project folder in VS Code.
3. Open the PlatformIO terminal.
4. Run:

```bash
pio run
```

## 🧪 Simulation Instructions

1. Open the project in VS Code.
2. Press `Ctrl + Shift + P`.
3. Search for `Wokwi: Start Simulator`.
4. Start the simulation and observe the simulated inputs and outputs.

## 📊 Dashboard

1. Open the `dashboard` folder in VS Code.
2. Open `index.html`.
3. Select **Open with Live Server**.
4. View the dashboard in your browser.

## 📡 MQTT Communication

The project uses the following MQTT topic:

```text
college-demo/smart-home-energy/node01
```

## ⚠️ Safety Disclaimer

This project is a simulated demonstration.

- Potentiometers do not measure actual voltage or current.
- Apparent power is not certified true power.
- Never connect mains electricity directly to the ESP32.
- Use appropriate isolated and protected sensing circuits for any future real-world implementation.

## 🔮 Future Improvements

- Integration with actual isolated voltage and current sensors.
- Historical energy usage visualization.
- Data logging and reporting.
- Mobile-friendly monitoring interface.
- Secure MQTT communication.

## 👨‍💻 Author

**Vinodkuwar**

GitHub: [@vinodkuwar](https://github.com/vinodkuwar)

## 📄 License

Add a license file if you intend to publish this project under an open-source license.
