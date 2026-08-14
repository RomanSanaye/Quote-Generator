import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

const port = process.env.PORT || 3000;

const quotes = [
  {
    quote: "Success begins with the courage to start.",
    author: "Ronaldo"
  },
  {
    quote: "Small steps today build big futures tomorrow.",
    author: "Lionel Messi"
  },
  {
    quote: "Discipline beats motivation when motivation fades.",
    author: "Zinedine Zidane"
  },
  {
    quote: "Dreams work when you do consistently.",
    author: "Neymar Jr."
  }
];

function pickRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

app.get("/", (req, res) => {
  console.error("Received a request for a quote");
  const quote = pickRandomQuote();
  res.json(quote);
});

app.post("/", (req, res) => {
  console.error("Received a new quote from User");

  const bodyBytes = [];
  req.on("data", (chunk) => bodyBytes.push(...chunk));
  req.on("end", () => {
    const bodyString = String.fromCharCode(...bodyBytes);
    let body;
    try {
      body = JSON.parse(bodyString);
    } catch (error) {
      console.error(`Failed to parse body ${bodyString} as JSON: ${error}`);
      res.status(400).send("Expected body to be JSON.");
      return;
    }
    if (typeof body != "object" || !("quote" in body) || !("author" in body)) {
      console.error(
        `Failed to extract quote and author from post body: ${bodyString}`
      );
      res
        .status(400)
        .send(
          "Expected body to be a JSON object containing keys quote and author."
        );
      return;
    }
    if (typeof body.quote !== "string" || body.quote.trim() === "") {
      res.status(400).send("Quote must be a non-empty string.");
      return;
    }

    if (typeof body.author !== "string" || body.author.trim() === "") {
      res.status(400).send("Author must be a non-empty string.");
      return;
    }

    if (/^\d+$/.test(body.quote.trim())) {
      res.status(400).send("Quote cannot contain only numbers.");
      return;
    }

    if (/^\d+$/.test(body.author.trim())) {
      res.status(400).send("Author cannot contain only numbers.");
      return;
    }

    quotes.push({
      quote: body.quote,
      author: body.author
    });
    res.send("ok");
  });
});

app.listen(port, () => {
  console.error(`Quote server listening on port ${port}`);
});
