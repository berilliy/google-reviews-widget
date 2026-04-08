import dotenv from 'dotenv'
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as LocalStrategy } from "passport-local";
import User from '../models/user.js';
import passport from 'passport';
import bcrypt from "bcryptjs";

dotenv.config();

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:4444/auth/google/callback"
}, async (accessToken, refreshToken, profile, done) => {
    try {
        
        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
            user = await User.create({
                googleId: profile.id,
                displayName: profile.displayName,
                email: profile.emails[0].value
            })
        }
        
        return done(null, user)
    } catch (err) {
        return done(err, null)
    }
}))

////// local auth

passport.use(new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password'
}, async (email, password, done) => {
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return done(null, false, {message: "Wrong email or password."})
        } 

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return done(null, false, {message: "Wrong email or PASSWORD."})
        }

        return done(null, user)

    } catch (err) {
        return done(err, null)
    }
}))

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});