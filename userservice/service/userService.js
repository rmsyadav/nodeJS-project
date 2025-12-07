const express = require('express');
const axios = require('axios');
const { encryptPassword, verifyPassword } = require('../util/getEncryptedPassword');
const { generateToken } = require('./authService');
const userModal = require('../database-connection/userModal');


const loginUser = async (req, res) => {
    try {
        const { emailId, password } = req.body;
        const user = await userModal.findOne({ emailId });
        if (!user) {
            return res.status(400).json({
                status: false,
                message: "User not found"
            });
        }
        console.log("User found:", user);
        const isMatch = await verifyPassword(password, user.password);
        console.log("Password match:", isMatch);
        
        if (!isMatch) {
            return res.status(401).json({
                status: false,
                message: "Invalid password"
            });
        }
        const token = await generateToken({ userId: emailId, password })
        res.status(200).json({
            status: true,
            token: token.data,
            message: "Login successful"
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: "Login error",
            error: err.message,
        });
    }
};


const registerUser = async (req, res) => {
    try {
        const { fullName, emailId, password } = req.body;

        if (!fullName || !emailId || !password) {
            return res.status(400).json({
                status: false,
                message: "All fields are required"
            });
        }

        const hashedPassword = await encryptPassword(password);
        const user = new userModal({ fullName, emailId, password: hashedPassword });
        await user.save();

        res.status(201).json({
            status: true,
            message: "User created successfully",
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: "Error creating user",
            error: err.message
        });
    }
};

module.exports = { registerUser, loginUser };
