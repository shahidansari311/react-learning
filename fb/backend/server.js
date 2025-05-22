import express from "express";
// import cors from 'cors'
const app = express();


// app.use(cors())
app.get("/", (req, res) => {
  res.send("server is ready");
});

app.get("/api/users", (req, res) => {
  const users= [
    {
      "id": 1,
      "name": "Shahid Ansari",
      "email": "shahid@example.com",
      "age": 20
    },
    {
      "id": 2,
      "name": "Aarav Mehta",
      "email": "aarav@example.com",
      "age": 22
    },
    {
      "id": 3,
      "name": "Sneha Kapoor",
      "email": "sneha@example.com",
      "age": 19
    },
    {
      "id": 4,
      "name": "Rohan Verma",
      "email": "rohan@example.com",
      "age": 21
    },
    {
      "id": 5,
      "name": "Priya Singh",
      "email": "priya@example.com",
      "age": 20
    },
    {
      "id": 6,
      "name": "Ankit Sharma",
      "email": "ankit@example.com",
      "age": 23
    },
    {
      "id": 7,
      "name": "Meera Nair",
      "email": "meera@example.com",
      "age": 18
    },
    {
      "id": 8,
      "name": "Dev Patel",
      "email": "dev@example.com",
      "age": 24
    },
    {
      "id": 9,
      "name": "Isha Malhotra",
      "email": "isha@example.com",
      "age": 22
    },
    {
      "id": 10,
      "name": "Rahul Joshi",
      "email": "rahul@example.com",
      "age": 21
    }
  ]

  res.send(users);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server at https://localhost:${port}`);
});
