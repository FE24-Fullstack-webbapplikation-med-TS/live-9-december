import express from "express";
import helmet from "helmet";
const PORT = process.env || 8000;

const app = express();

//app.use(helmet());

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"], // Endast resurser från samma domän är tillåtna
        scriptSrc: ["'self'", "https://animejs.cdn.com"], // Skript från samma domän och en extern CDN är tillåtna
        styleSrc: ["'self'", "https://fonts.googleapis.com"], // Stilmallar från samma domän och Google Fonts är tillåtna
        fontSrc: ["'self'", "https://fonts.gstatic.com"], // Teckensnitt från samma domän och Google Fonts är tillåtna
        objectSrc: ["'none'"], // Inga objekt (t.ex. Flash eller filmer) får användas
        connectSrc: ["'self'"], // Inga externa anslutning tillåts (t.ex. websockets)
        imgSrc: ["'self'", "https://trusted.images.com"], // Bilder från samma domän samt en extern domän är tillåtna
      },
    },
  })
);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(3000, () => {
  console.log("Server started");
});
