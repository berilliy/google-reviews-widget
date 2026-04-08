import express from "express";
import mongoose from "mongoose";
import dotenv from 'dotenv'
import passport from "passport";
import authRoutes from "./routes/auth.js";
import businessRoutes from "./routes/business.js";
import session from "express-session";
import "./utils/auth.js";
import cors from 'cors';

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

app.use(cors({
    origin: 'http://127.0.0.1:5500',  // Allow this origin
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-custom-header'],  // Allow these headers
  }));

const mongodbKey = process.env.CLUSTER_URL

mongoose.connect(
    mongodbKey
).then(() => {
    console.log('DB OK')
}).catch((err) => {console.log('db err', err)});

app.use("/auth", authRoutes);
app.use("/business", businessRoutes);

app.get("/", (req, res) => res.send("Home Page"));
app.get("/dashboard", (req, res) => {
  if (!req.isAuthenticated()) return res.redirect("/auth/login");
  res.send(`Welcome, ${req.user.displayName}`);
});

app.get('/', (req, res) => {
    res.send({
        message: 'Hello world!'
    })
})


app.listen(4444, (err) => {
    if (err) {
        return console.log(err)
    }

    console.log('Server OK')
});