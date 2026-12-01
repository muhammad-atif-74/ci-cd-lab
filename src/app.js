const express = require("express")


const app = express();
app.use(express.json());



app.get("/", (req, res) => {
    res.json({
        "message": "Node.js CI/CD Lab",
        "version": "1.0.0"
    })
})

app.get("/health", (req, res) => {
    res.json({
        "status": "ok",
        "uptime": process.uptime() -1
    })
})

app.get("/api/version", (req, res) => {
    res.json({
        "version": "1.0.0"
      })
})


module.exports = app