import a from './app.js'; 

const h1 = document.createElement('h1');
h1.innerHTML = "hello world " + a;

document.body.appendChild(h1);
console.log(h1);