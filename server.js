const express = require("express");

const http = require("http");

const { Server } = require("socket.io");

const mongoose = require("mongoose");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.use(express.static("public"));

mongoose
  .connect(
    "mongodb://jasik:mars2004@ac-keak5sn-shard-00-00.3ofpkqz.mongodb.net:27017,ac-keak5sn-shard-00-01.3ofpkqz.mongodb.net:27017,ac-keak5sn-shard-00-02.3ofpkqz.mongodb.net:27017/?ssl=true&replicaSet=atlas-ngxy8a-shard-0&authSource=admin&appName=Cluster0",
  )

  .then(() => {
    console.log("MongoDB подключена 😄");
  })

  .catch((err) => {
    console.log(err);
  });

const messageSchema = new mongoose.Schema({
  name: String,

  text: String,

  time: String,
});

const Message = mongoose.model("Message", messageSchema);

io.on("connection", async (socket) => {
  console.log("Пользователь подключился");

  const messages = await Message.find();

  socket.emit("load messages", messages);

  socket.on("chat message", async (data) => {
    const message = new Message({
      name: data.name,

      text: data.text,

      time: new Date().toLocaleTimeString(),
    });

    await message.save();

    io.emit("chat message", {
      name: data.name,

      text: data.text,

      time: message.time,
    });
  });
});

server.listen(3000, () => {
  console.log("СЕРВЕР ЗАПУЩЕН");
});
