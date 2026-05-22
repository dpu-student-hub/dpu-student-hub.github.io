var notebookData = {}; 
var currentTopic = "";

function addCategory() {
  var input = document.getElementById("categoryInput");
  var title = input.value.trim();
  if (title === "") return;

  if (!notebookData[title]) {
    notebookData[title] = {
      text: "",
      links: []
    }; 
  }

  renderCategories();
  input.value = "";
}

function renderCategories() {
  var ul = document.getElementById("categoryList");
  ul.innerHTML = "";
  for (var topic in notebookData) {
    let topicName = topic;
    var li = document.createElement("li");
    li.className = "item-card";
    li.innerHTML = `<span>📚 ${topicName}</span> <span>ڤەکرن ➡️</span>`;
    li.onclick = function() { openTopic(topicName); };
    ul.appendChild(li);
  }
}

function openTopic(topicName) {
  currentTopic = topicName;
  document.getElementById("mainScreen").style.display = "none";
  document.getElementById("detailsScreen").style.display = "block";
  document.getElementById("detailsTitle").innerText = topicName;
  
  document.getElementById("notepadText").value = notebookData[topicName].text;
  renderLinks();
}

function saveContent() {
  var textarea = document.getElementById("notepadText");
  if (currentTopic === "") return;

  notebookData[currentTopic].text = textarea.value;
  alert("تێبینی ب سەرکەفتن هاتنە پاشکەوتکرن! 💾");
}

function addLink() {
  var nameInput = document.getElementById("linkNameInput");
  var urlInput = document.getElementById("linkUrlInput");
  var name = nameInput.value.trim();
  var url = urlInput.value.trim();
  
  if (name === "" || url === "" || currentTopic === "") return;

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  notebookData[currentTopic].links.push({ name: name, url: url });
  renderLinks();
  nameInput.value = "";
  urlInput.value = "";
}

function renderLinks() {
  var ul = document.getElementById("linkList");
  ul.innerHTML = "";
  var links = notebookData[currentTopic].links;
  links.forEach(function(item, index) {
    var li = document.createElement("li");
    li.className = "link-item";
    li.innerHTML = `
      <a href="${item.url}" target="_blank">🔗 ${item.name}</a>
      <span class="delete-btn" onclick="deleteLink(${index})">❌</span>
    `;
    ul.appendChild(li);
  });
}

function deleteLink(index) {
  notebookData[currentTopic].links.splice(index, 1);
  renderLinks();
}

function goBack() {
  document.getElementById("mainScreen").style.display = "block";
  document.getElementById("detailsScreen").style.display = "none";
  renderCategories();
}
