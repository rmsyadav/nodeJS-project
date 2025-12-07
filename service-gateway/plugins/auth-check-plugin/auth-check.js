module.exports = {
  name: 'auth-check',
  policy: (actionParams) => {
    console.log("AUTH-CHECK POLICY FILE LOADED");
    return (req, res, next) => {
      const token = req.headers.authorization;
      if (!token) {
        res.status(401).send({ error: "No token" });
        return;
      }

      const axios = require("axios");
      
      axios.post("http://localhost:8082/api/auth/verify", {}, {
        headers: { Authorization: token }
      })
      .then(() => next())
      .catch(() => {
        res.status(401).send({ error: "Invalid token" });
      });
    };
  }
};
