const API = "http://localhost:5000/api/books";

// 🔹 Load books when page opens
async function fetchBooks() {
  const res = await fetch(API);
  const books = await res.json();

  const list = document.getElementById("bookList");
  list.innerHTML = "";

  books.forEach(book => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${book.title} - ${book.author} - ₹${book.price}
      <button onclick="deleteBook('${book._id}')">❌</button>
    `;

    list.appendChild(li);
  });
}

// 🔹 Add book
async function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const price = document.getElementById("price").value;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, author, price })
  });

  fetchBooks(); // refresh list
}

// 🔹 Delete book
async function deleteBook(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchBooks(); // refresh list
}

// Load books initially
fetchBooks();