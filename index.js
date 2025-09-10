import express from "express";
import bodyParser from "body-parser";
const app = express();
const port = process.env.PORT || 3000;
const arr = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/blogs", (req, res) => {
  res.render("index.ejs", { array: arr });
});

app.post("/submit", (req, res) => {
  const date = new Date();
  const time =
    date.getDate() +
    "/" +
    (date.getMonth() + 1) +
    "/" +
    date.getFullYear() +
    " : " +
    date.getHours() +
    ":" +
    date.getMinutes();
  console.log(time);
  const content = req.body["blog"];
  const authorName = req.body["author"];
  arr.unshift([authorName, time, content]);
  res.render("index.ejs", {
    auth: authorName,
    blogBody: content,
    datePosted: time,
    array: arr,
  });
});
app.get("/delete/:id", (req, res) => {
  const id = req.params.id;
  arr.splice(id, 1);
  res.render("index.ejs", { array: arr });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
