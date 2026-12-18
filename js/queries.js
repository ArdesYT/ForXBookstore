async function fetchBookDetails() {
  try {
    const bookID = document.getElementById("book-id").value;
    const response = await fetch(`api/books/${bookID}`);
    if (!response.ok) {
      throw new Error("Hiba a könyv adatainak lekérésekor");
    }
    const bookDetails = await response.json();
    document.getElementById("book-result").style.display = "block";

    document.getElementById("book-title").textContent = bookDetails.title;
    document.getElementById("book-author").textContent = bookDetails.author;
    document.getElementById("stock-amount").textContent = bookDetails.stock;
  } catch (error) {
    console.error("Error fetching book details:", error);
  }
}

document.getElementById("book-lookup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  return fetchBookDetails();
});
