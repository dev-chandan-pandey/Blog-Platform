const express = require("express");
const app = express();
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const logger = require('./middleware/loggerMiddleware');

app.use('/auth', authRoutes);
app.use(logger);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});