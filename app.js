import express from "express";
const app = express();
import empRouter from "#api/employees";

export default app;
// middleware handlers
app.use(express.json());

// http://localhost: 3000
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// handles requests with /employees
app.use("/employees", empRouter);

// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
