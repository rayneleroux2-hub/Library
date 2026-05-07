const myLibrary = [];

function Book(title, author, pages, isRead) {
  this.id = crypto.randomUUID();  
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleReadStatus = function() {
  this.isRead = !this.isRead;
}

function addBookToLibrary(title, author, pages, isRead) {
  const newBook = new Book(title, author, pages, isRead);
  myLibrary.push(newBook);
}

function displayBooks() {
  const libraryContainer = document.querySelector("#library");
  libraryContainer.innerHTML = "";

  for (let book of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages}</p>
        <p>Status: ${book.isRead ? "Yes" : "No"}</p>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
        myLibrary = myLibrary.filter(b => b.id !== card.dataset.id);
        displayBooks();
    });
   

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.addEventListener("click", () => {
        const bookToToggle = myLibrary.find(b => b.id === card.dataset.id);
        book.toggleReadStatus();
        displayBooks();
    });

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("button-container");

    buttonContainer.appendChild(deleteBtn);
    buttonContainer.appendChild(toggleBtn);

    card.appendChild(buttonContainer);

    libraryContainer.appendChild(card);

    card.dataset.id = book.id;
  }
}

addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, false);
addBookToLibrary("1984", "George Orwell", 328, true);


displayBooks();

const dialog = document.querySelector("#bookDialog")
const newBookBtn = document.querySelector("#newBookBtn")
const closeDialogBtn = document.querySelector("#closeDialog")

newBookBtn.addEventListener("click", () => {
  dialog.showModal();
})

closeDialogBtn.addEventListener("click", () => {
  dialog.close();
})

const form = document.querySelector("#bookForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const title = formData.get("title");
    const author = formData.get("author");
    const pages = Number(formData.get("pages"));
    const isRead = formData.get("isRead") === "on";

    addBookToLibrary(title, author, pages, isRead);
    displayBooks();

    form.reset();
    dialog.close();
})