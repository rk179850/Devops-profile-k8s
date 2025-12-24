const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/profile", (req, res) => {

  res.json({
    name: "Ritesh Kumar",
    role: "DevOps Intern",
    company: "Orbiqe Technologies",
    skills: ["Docker", "Linux", "Docker", "Kubernetes", "AWS","Terraform"]
  });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
