import express from "express";
import passport from "passport";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.get('/google', 
    passport.authenticate("google", { scope: ['profile', 'email'] }));

router.get('/google/callback', 
    passport.authenticate('google', { failureRedirect: '/login' }),
    function(req, res) {
      res.redirect('/');
    });

///// local auth

router.post("/register", registerDB)

async function registerDB(req, res) {
    try {
        const email = req.body.email
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "Email already exists."
            })
        }
        console.log(req.body)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        user = await User.create({
            email,
            password: hashedPassword,
            displayName: req.body.displayName
        });

        res.status(200).json({ ...user, message: "User registered successfully" });
    } catch (err) {
        console.log(err)
        res.status(500).json({ 
            message: "Something went wrong. Server issue."
        })
    }
}

router.post('/login', 
    passport.authenticate('local', { failureRedirect: '/login' }),
    function(req, res) {
      res.redirect('/');
    }
);

router.get("/logout", (req, res) => {
    req.logout(err => {
        if (err) return next(err);
        res.redirect("/");
    });
});

export default router;