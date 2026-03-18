let emails = [];

async function loadEmails() {
  const res = await fetch("emails.json");
  emails = await res.json();
  renderList(emails);
}

function renderList(data) {
  const list = document.getElementById("emailList");
  list.innerHTML = "";

  data.forEach(email => {
    const div = document.createElement("div");
    div.className = "email-item";
    div.innerHTML = `
      <strong>${email.subject}</strong>
      <span>${email.from}</span>
      <small>${email.date}</small>
    `;

    div.onclick = () => openEmail(email);
    list.appendChild(div);
  });
}

function openEmail(email) {
  const view = document.getElementById("emailView");
  view.innerHTML = `
    <h2>${email.subject}</h2>
    <p><strong>From:</strong> ${email.from}</p>
    <p><strong>Date:</strong> ${email.date}</p>
    <hr>
    <p>${email.body}</p>
  `;
}

document.getElementById("search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = emails.filter(email =>
    email.subject.toLowerCase().includes(query) ||
    email.from.toLowerCase().includes(query) ||
    email.body.toLowerCase().includes(query)
  );
  renderList(filtered);
});

loadEmails();
