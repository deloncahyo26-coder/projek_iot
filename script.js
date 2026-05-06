// koneksi ke MQTT via WebSocket
const client = mqtt.connect("wss://broker.emqx.io:8084/mqtt");

// topik harus sama dengan ESP32
const dataTopic = "smart/env/data";
const cmdTopic = "smart/env/cmd";

client.on("connect", () => {
  console.log("MQTT Connected");
  client.subscribe(dataTopic);
});

client.on("message", (topic, message) => {
  try {
    const data = JSON.parse(message.toString());

    document.getElementById("temp").innerText = data.temp + " °C";
    document.getElementById("hum").innerText = data.hum + " %";
    document.getElementById("gas").innerText = data.gas;
    document.getElementById("ph").innerText = data.ph;
    document.getElementById("status").innerText = data.status;

  } catch (e) {
    console.log("Error parsing data", e);
  }
});

// fungsi kirim perintah ke ESP32
function sendCommand(cmd) {
  client.publish(cmdTopic, cmd);
}