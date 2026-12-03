require("dotenv").config()
const connectDB = require("./DB/db")
const app = require("./app")

const PORT = process.env.PORT || 5000

connectDB()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
