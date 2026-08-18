const nextQuoteBtn = document.getElementById("next-quote-btn");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuote = document.getElementById("new-quote");
const newAuthor = document.getElementById("new-author");
const addQuoteBtn = document.getElementById("add-quote-btn");
const successMessage = document.getElementById("success-message");
const errorMessage = document.getElementById("error-message");

nextQuoteBtn.addEventListener("click", async () => {
  const response = await fetch(
    "https://psh3zstb9feojvpdvobw2k9y.trainees.hosting.cyf.academy/",
  );
  const quote = await response.json();

  quoteText.textContent = `' ${quote.quote} '`;
  quoteAuthor.textContent = ` — ${quote.author}`;
});

// ======> Post request to the backend
addQuoteBtn.addEventListener("click", async () => {
  const quote = newQuote.value;
  const author = newAuthor.value;

  successMessage.textContent = "";
  errorMessage.textContent = "";

  // validating the inputs
  if (quote === "" || author === "") {
    errorMessage.style.display = "block";
    successMessage.style.display = "none";

    errorMessage.textContent = "Please enter both a quote and an author.";
    setTimeout(() => {
      errorMessage.style.display = "none";
    }, 3000);

    return;
  }
  // Check if quote contains only numbers
  if (/^\d+$/.test(quote.trim())) {
    errorMessage.style.display = "block";
    successMessage.style.display = "none";

    errorMessage.textContent = "Quote cannot contain only numbers.";
    newQuote.value = "";
    newAuthor.value = "";
    setTimeout(() => {
      errorMessage.style.display = "none";
    }, 3000);
    return;
  }

  const response = await fetch(
    "https://psh3zstb9feojvpdvobw2k9y.trainees.hosting.cyf.academy/",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quote: quote,
        author: author,
      }),
    },
  );

  const result = await response.text();

  console.log("Server response:", result);

  newQuote.value = "";
  newAuthor.value = "";

  successMessage.style.display = "block";
  successMessage.textContent = "✓ Quote added successfully!";
  setTimeout(() => {
    successMessage.textContent = "";
  }, 3000);
});
