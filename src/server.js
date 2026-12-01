const app = require("./app")

const PORT = process.env.PORT || 8080
app.listen(PORT, () => {
    console.log(`[SERVER STARTED] running on http://localhost:${PORT}`)
})