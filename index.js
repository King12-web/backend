const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express = require("express");
const ejs = require("ejs");
const app = express();
const dotenv = require("dotenv");
const path = require("path");
const mongoose = require("mongoose");
dotenv.config();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); //body parser middleware
app.use(express.json()); //body parser middleware
const cors = require ("cors")

app.use(cors())

const URI = process.env.DB_URI;
mongoose
  .connect(URI)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.log("Database connection failed");
    console.log(err);
  });


  const UserRouter = require("./routes/user.routes");
const connectDB = require('./database/connectDB');
  app.use("/api/v1/", UserRouter);

  

//creating a request syntax
//app.get(path,callback)
app.get("/", (request, response) => {
  response.send("Application working fine");
});

let studentObj = {
  fullname: "Umar olarinde",
  complexion: "dark",
  age: 16,
  height: "6ft",
};

let studentsArr = [
  {
    fullname: "Adeoti Solomon",
    gender: "Male",
    complexion: "fair",
    age: 16,
    height: "6ft",
  },
  {
    fullname: "Dimson chinoye",
    gender: "Female",
    complexion: "dark",
    age: 21,
    height: "5.5ft",
  },
  {
    fullname: "Kajola Aderemi",
    gender: "Male",
    complexion: "light",
    age: 18,
    height: "5.8ft",
  },
  {
    fullname: "Adedoyin Dairo",
    gender: "Female",
    complexion: "light",
    age: 24,
    height: "5.1ft",
  },
  {
    fullname: "Akinyemi Adebayo",
    gender: "Male",
    complexion: "caramel",
    age: 35,
    height: "6.5ft",
  },
  {
    fullname: "koladele Adekunle",
    gender: "Male",
    complexion: "dark",
    age: 27,
    height: "8ft",
  },
  {
    fullname: "Araoti Ademola",
    gender: "Male",
    complexion: "dark",
    age: 19,
    height: "5.9ft",
  },
  {
    fullname: "Agoro Temilade Abideal",
    gender: "Female",
    complexion: "caramel",
    age: 25,
    height: "7.6ft",
  },
  {
    fullname: "Evans ojuma",
    gender: "Male",
    complexion: "chocolate",
    age: 36,
    height: "8ft",
  },
  {
    fullname: "Aisha Adekanye",
    gender: "Female",
    complexion: "light",
    age: 24,
    height: "6.0ft",
  },
];

app.get("/allStudents", (req, res) => {
  res.render("allStudents", { studentsArr });
});

app.get("/students", (req, res) => {
  res.send(studentsArr);
});

app.get("/student", (req, res) => {
  res.render("student", { studentObj });
});

app.get("/student", (req, res) => {
  res.send(studentObj);
});

app.get("/indexejs", (req, res) => {
  let gender = "female";
  res.render("index", { gender });
});

app.get("/file", (req, res) => {
  console.log("something");
  console.log(__dirname);
  let dir = path.join(__dirname, "index.html");
  res.sendFile(dir);
});
app.get("/img", (req, res) => {
  let dir = path.join(__dirname, "image.png");
  res.sendFile(dir);
});

app.post("/deleteStudents/:id", (req, res) => {
  console.log(req.params);
  // const id = res.params.id
  const { id } = req.params;
  studentsArr.splice(id, 1);

  res.render("allStudents", { studentsArr });
});
// app.post("/editStudents/:id", (req, res) => {
//     // console.log(req.params);
//     // const { id } = req.params
//     // studentsArr.splice(id, 1, req.body)
//     // res.render("allStudents", { studentsArr })

// })

app.get("/addStudent", (req, res) => {
  res.render("addStudent");
});

app.post("/addStudent", (req, res) => {
  console.log("i am working");

  console.log(req.body);
  studentsArr.push(req.body);
  res.redirect("/allStudents");
});

//CRUD Create update Read Delete
app.get("/editStudents/:id", (req, res) => {
  const { id } = req.params;
  res.render("editStudents");
});

app.post("/editStudents/:id", (req, res) => {
  const { id } = req.params;
  studentsArr.splice(id, 1, req.body);
  res.render("allStudents", { studentsArr });
});



//creation of the server
//app.listen(port,callback)

app.listen(process.env.PORT, (err) => {
  if (err) {
    console.error("cannot start server at this time");
  } else {
    console.log(`Server is running on port ${process.env.PORT}`);
  }
});

module.exports=async(req, res)=>{
  await connectDB()
  return app(req, res)
}

