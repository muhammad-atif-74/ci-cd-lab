const express = require("express")
const OS = require("os")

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
        "uptime": process.uptime()
    })
})

app.get("/api/version", (req, res) => {
    res.json({
        "version": "1.0.0"
      })
})


app.get("/api/system-info", (req, res) => {
    res.json({
        status: "ok",
        data: {
            platform: OS.platform(),
            hostname: OS.hostname(),
            arch: OS.arch(),
            cores: OS.cpus().length,
            freeMemory: `${Math.round(OS.freemem() / 1024 / 1024)} MB`


        }
    })
})

module.exports = app