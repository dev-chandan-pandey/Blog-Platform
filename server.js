const express = require("express");
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const logger = require('./middleware/loggerMiddleware');
const postRoutes = require('./routes/postRoutes');
connectDB = require('./config/db');
const app = express();
connectDB();
app.use(express.json());
app.use(logger);
app.use('/auth', authRoutes);
app.use('/posts', postRoutes);
app.use(errorHandler);


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});