import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("server is ready");
});

app.get("/users", (req, res) => {
  const users= [
        {
          name: "Shahid Ansari",
          email: "shahid@example.com",
          age: 20,
        },
        {
          name: "Aarav Mehta",
          email: "aarav@example.com",
          age: 22,
        },
        {
          name: "Sneha Kapoor",
          email: "sneha@example.com",
          age: 19,
        },
        {
          name: "Rohan Verma",
          email: "rohan@example.com",
          age: 21,
        },
        {
          name: "Priya Singh",
          email: "priya@example.com",
          age: 20,
        },
        {
          name: "Ankit Sharma",
          email: "ankit@example.com",
          age: 23,
        },
        {
          name: "Meera Nair",
          email: "meera@example.com",
          age: 18,
        },
        {
          name: "Dev Patel",
          email: "dev@example.com",
          age: 24,
        },
        {
          name: "Isha Malhotra",
          email: "isha@example.com",
          age: 22,
        },
        {
          name: "Rahul Joshi",
          email: "rahul@example.com",
          age: 21,
        },
      ]
  res.send(users);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server at https://localhost:${port}`);
});
