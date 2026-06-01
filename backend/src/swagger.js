const swaggerJsdoc = require(
  "swagger-jsdoc"
);

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title:
        "Backend Assignment API",
      version: "1.0.0",
      description:
        "Authentication & Task API",
    },

    servers: [
      {
        url:
          "http://localhost:5000/api/v1",
      },
    ],
  },

  apis: [],
};

const specs =
  swaggerJsdoc(options);

module.exports = specs;