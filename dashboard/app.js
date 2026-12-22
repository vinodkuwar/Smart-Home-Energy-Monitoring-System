
const broker = "wss://broker.emqx.io:8084/mqtt";
const topic = "college-demo/smart-home-energy/node01";

// Dashboard elements
const voltageElement = document.getElementById("voltage");
const currentElement = document.getElementById("current");
const powerElement = document.getElementById("power");
const energyElement = document.getElementById("energy");

const statusElement = document.getElementById("status");
const messageElement = document.getElementById("message");
const canvas = document.getElementById("powerChart");

// Chart settings
const ctx = canvas ? canvas.getContext("2d") : null;
const powerHistory = [];
const MAX_POINTS = 40;

// Update connection status
function updateStatus(text, connected = false) {
    if (statusElement) {
        statusElement.textContent = text;
        statusElement.style.color = connected ? "#4ade80" : "#ff7777";
    }
}

// Display dashboard message
function updateMessage(text) {
    if (messageElement) {
        messageElement.textContent = text;
    }
}

// MQTT connection
updateStatus("Connecting to MQTT...");

if (typeof mqtt === "undefined") {
    updateStatus("MQTT library failed to load");
    updateMessage("Check your internet connection and MQTT.js script.");
    throw new Error("MQTT.js library is unavailable");
}

const client = mqtt.connect(broker, {
    clientId: "dashboard_node01_" + Math.random().toString(16).slice(2, 10),
    clean: true,
    connectTimeout: 15000,
    reconnectPeriod: 3000,
    keepalive: 30
});

// Successful connection
client.on("connect", function () {
    console.log("Connected to MQTT broker");

    updateStatus("MQTT Connected", true);
    updateMessage("Connected. Waiting for ESP32 data...");

    client.subscribe(topic, function (error) {
        if (error) {
            console.error("Subscription error:", error);
            updateStatus("Subscription failed");
        } else {
            console.log("Subscribed to:", topic);
            updateMessage("Subscribed. Waiting for ESP32 data...");
        }
    });
});

// Receive ESP32 data
client.on("message", function (receivedTopic, payload) {
    if (receivedTopic !== topic) return;

    try {
        const data = JSON.parse(payload.toString());

        const voltage = Number(data.voltage);
        const current = Number(data.current);
        const power = Number(data.power);
        const energy = Number(data.energy);

        if (![voltage, current, power, energy].every(Number.isFinite)) {
            throw new Error("Invalid numeric telemetry values");
        }

        // Update dashboard readings
        if (voltageElement) {
            voltageElement.textContent = voltage.toFixed(2);
        }

        if (currentElement) {
            currentElement.textContent = current.toFixed(2);
        }

        if (powerElement) {
            powerElement.textContent = power.toFixed(2);
        }

        if (energyElement) {
            energyElement.textContent = energy.toFixed(4);
        }

        // Update power chart
        powerHistory.push(power);

        if (powerHistory.length > MAX_POINTS) {
            powerHistory.shift();
        }

        drawPowerChart();

        updateStatus("Live Data Received", true);
        updateMessage("Receiving live ESP32 energy readings.");

        console.log("ESP32 telemetry:", data);

    } catch (error) {
        console.error("Invalid MQTT message:", error);
        updateMessage("Received invalid telemetry data.");
    }
});

// MQTT errors
client.on("error", function (error) {
    console.error("MQTT error:", error);
    updateStatus("MQTT Connection Error");
});

client.on("offline", function () {
    console.warn("MQTT client offline");
    updateStatus("MQTT Offline");
});

client.on("reconnect", function () {
    console.log("Reconnecting to MQTT...");
    updateStatus("Reconnecting to MQTT...");
});

client.on("close", function () {
    console.log("MQTT connection closed");
});

// Draw live power chart
function drawPowerChart() {
    if (!canvas || !ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (powerHistory.length === 0) return;

    const maxPower = Math.max(...powerHistory, 100);
    const padding = 30;

    // Chart background
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = padding + i * (height - 2 * padding) / 4;

        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Power line
    ctx.beginPath();

    powerHistory.forEach((value, index) => {
        const x = padding +
            index * (width - 2 * padding) /
            Math.max(MAX_POINTS - 1, 1);

        const y = height - padding -
            (value / maxPower) * (height - 2 * padding);

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Latest power label
    ctx.fillStyle = "#ffffff";
    ctx.font = "14px Arial";
    ctx.fillText(
        "Power: " + powerHistory[powerHistory.length - 1].toFixed(2) + " W",
        padding,
        20
    );
}

// Initial chart
drawPowerChart();

console.log("Smart Home Energy Dashboard initialized.");
console.log("MQTT broker:", broker);
console.log("MQTT topic:", topic);
