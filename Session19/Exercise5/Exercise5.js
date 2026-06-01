let openModalBtn = document.getElementById("openModalBtn");
let modal = document.getElementById("modal");
let closeBtn = document.getElementById("closeBtn");
let saveBtn = document.getElementById("saveBtn");
let siteName = document.getElementById("siteName");
let siteUrl = document.getElementById("siteUrl");
let bookmarkList = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function saveLocalStorage() {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function renderBookmarks() {
    bookmarkList.innerHTML = "";

    for (let i = 0; i < bookmarks.length; i++) {
        let div = document.createElement("div");
        div.className = "bookmark";

        div.innerHTML = `
            <span class="deleteBtn" onclick="deleteBookmark(${i})">×</span>
            <a href="${bookmarks[i].url}" target="_blank">
                🔗 ${bookmarks[i].name}
            </a>
        `;

        bookmarkList.appendChild(div);
    }
}

openModalBtn.onclick = function () {
    modal.style.display = "block";
};

closeBtn.onclick = function () {
    modal.style.display = "none";
};

saveBtn.onclick = function () {
    let name = siteName.value.trim();
    let url = siteUrl.value.trim();

    if (name === "" || url === "") {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }

    bookmarks.push({
        name: name,
        url: url
    });

    saveLocalStorage();
    renderBookmarks();

    siteName.value = "";
    siteUrl.value = "";
    modal.style.display = "none";
};

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    saveLocalStorage();
    renderBookmarks();
}

renderBookmarks();