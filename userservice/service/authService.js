const axios = require('axios');

const generateToken = async (payload) => {
    const response = await axios.post('http://localhost:7000/api/auth/token', payload);
    return response.data;
}
    

module.exports = { generateToken };