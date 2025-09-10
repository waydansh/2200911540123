import express from "express"
import cors from "cors"
import { initializeLogger } from "../../logging-middleware/src/index"
import { requestLogger, errorLogger } from "./middleware/logging"
import urlRoutes from "./routes/urlRoutes"

const app = express()


initializeLogger({
  apiUrl: "http://20.244.56.144/evaluation-service",
  accessToken: process.env.ACCESS_TOKEN || "",
})


app.use(cors())
app.use(express.json())
app.use(requestLogger)


app.use("/", urlRoutes)


app.use(errorLogger)


app.use("*", (req, res) => {
  res.status(404).json({ error: "Endpoint not found" })
})

export default app
