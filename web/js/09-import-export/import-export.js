import { Message } from './Message.js';

const msg = document.getElementById('message');
// const msg2 = document.querySelector('#message');

console.log(msg);

msg.textContent = "Bonjour";

const p2 = document.createElement('p');
p2.textContent = "Toto";
p2.id = "message2";

document.body.appendChild(p2);

const newMessage = new Message();

console.log(newMessage);