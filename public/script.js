const socket = io();

const input = document.getElementById("input");

const send = document.getElementById("send");

const chat = document.getElementById("chat");

const nameInput = document.getElementById("name");

send.onclick = () => {
  const data = {
    name: nameInput.value,

    text: input.value,
  };

  socket.emit("chat message", data);

  input.value = "";
};

socket.on("chat message", (data) => {
  const div = document.createElement("div");

  div.className = "message";

  div.innerHTML = `

<b>${data.name}</b>

<p>${data.text}</p>

<small>${data.time}</small>

`;

  chat.appendChild(div);
});
socket.on("load messages", (messages) => {
  messages.forEach((data) => {
    const div = document.createElement("div");

    div.className = "message";

    div.innerHTML = `

        <b>${data.name}</b>

        <p>${data.text}</p>

        <small>${data.time}</small>

        `;

    chat.appendChild(div);
  });
});
