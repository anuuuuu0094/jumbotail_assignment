const express = require('express');
const routes = require('./routes/productRoutes');
const connectDB = require('./config/db')
const dotenv = require('dotenv')
dotenv.config()
const app = express();

app.use(express.json());


app.use("/api" , routes);

const PORT = process.env.PORT;
connectDB()
app.listen(PORT, () =>
  console.log(`Service listening on port${PORT}`)
);
