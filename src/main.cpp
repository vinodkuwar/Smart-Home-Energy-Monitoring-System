#include <Arduino.h>
#include <WiFi.h>
#include <PubSubClient.h>

const char* ssid = "Wokwi-GUEST";
const char* password = "";
const char* mqtt_server = "broker.emqx.io";
const char* topic = "college-demo/smart-home-energy/node01";

WiFiClient espClient;
PubSubClient mqtt(espClient);

const int voltagePin = 34;
const int currentPin = 35;

float energyWh = 0;
unsigned long lastPublish = 0;
unsigned long lastEnergyUpdate = 0;

void connectWiFi() {
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");
}

void connectMQTT() {
  while (!mqtt.connected()) {
    Serial.print("Connecting to MQTT...");
    if (mqtt.connect("ESP32_Energy_Node01")) {
      Serial.println("connected");
    } else {
      Serial.println("failed; retrying");
      delay(2000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);

  connectWiFi();
  mqtt.setServer(mqtt_server, 1883);
  lastEnergyUpdate = millis();
}

void loop() {
  if (!mqtt.connected()) connectMQTT();
  mqtt.loop();

  unsigned long now = millis();

  int rawVoltage = analogRead(voltagePin);
  int rawCurrent = analogRead(currentPin);

  float voltage = (rawVoltage / 4095.0) * 300.0;
  float current = (rawCurrent / 4095.0) * 20.0;
  float power = voltage * current;

  float hours = (now - lastEnergyUpdate) / 3600000.0;
  energyWh += power * hours;
  lastEnergyUpdate = now;

  if (now - lastPublish >= 2000) {
    lastPublish = now;

    char payload[200];
    snprintf(payload, sizeof(payload),
      "{\"voltage\":%.2f,\"current\":%.2f,\"power\":%.2f,\"energy\":%.4f}",
      voltage, current, power, energyWh);

    mqtt.publish(topic, payload, true);
    Serial.println(payload);
  }
}
