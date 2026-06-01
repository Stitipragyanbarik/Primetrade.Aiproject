const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require(
  "./routes/authRoutes"
);

const taskRoutes = require(
  "./routes/taskRoutes"
);

const errorHandler = require(
  "./middleware/errorMiddleware"
);

const swaggerUi = require(
  "swagger-ui-express"
);

const swaggerSpec = require(
  "./swagger"
);

const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use(
  "/api/v1/auth",
  authRoutes
);

app.use(
  "/api/v1/tasks",
  taskRoutes
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "Backend Running",
  });
});

app.use(errorHandler);

module.exports = app;