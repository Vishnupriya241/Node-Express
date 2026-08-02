import express from "express";
import router from "./routes/routes.mjs";
import cookieParser from "cookie-parser";
import session from "express-session";
import passport from "passport";
import {Strategy as LocalStrategy} from "passport-local";
import users from "./data/users.mjs";
import mongoose from "mongoose";
import User from "./mongoose/schema/user.mjs";
import { comparePassword } from "./utils/helper.mjs";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

const app = express();
app.use(express.json());
app.use(cookieParser("codeio"));


mongoose.connect("mongodb://localhost/expresss")
.then(() => {
  console.log("Connected to MongoDB");
})
.catch((err) => {
  console.error("Error connecting to MongoDB:", err);
}); 



app.use(session({
  secret: "romba secret",
  saveUninitialized: false,
  resave: false,
  cookie: { maxAge: 60000 * 60 }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use( new LocalStrategy({usernameField: "name", passwordField: "password"}, async (username, password, done) => {
  
  ///const user = users.find(user => user.name === username);
  try {
    const user = await User.findOne({ name: username });  
    if(!user) {
    return done(null, false, { message: "Incorrect username." });
  }
  if((await comparePassword(password, user.password))) {
    return done(null, false, { message: "Incorrect password." });
  }
  return done(null, user);   
  }catch(error){
    console.error("Error finding user:", error);
    return  done(error);
  }

}));



// passport.use(new GoogleStrategy({
//     clientID: "GOOGLE_CLIENT_ID",
//     clientSecret: "GOOGLE_CLIENT_SECRET",
//     callbackURL: "http://www.example.com/auth/google/callback"
//   },
//   async function(accessToken, refreshToken, profile, cb) {
//     try {
//       const user = await User.findOne({ googleId: profile.id });
//       if(user) {
//         return cb(null, user);
//       } else {
//         const email = profile.emails?.[0]?.value;
//         const newUser = new User.create({
//           googleId: profile.id,
//           name: profile.displayName,
//           email: email
//         });
//         await newUser.save();
//         return cb(null, newUser);
//       }
//     } catch (error) {
//       console.error("Error finding or creating user:", error);
//       return cb(error);
//     }
//   }
// ));



passport.deserializeUser( async (id, done) => {
  // const user = users.find(user => user.id === id);
  try {
    const user = await User.findById(id);
    if (!user) {
      return done(new Error("User not found"));
    }
    done(null, user);
  } catch (err) {
    return done(err);
  }
});

passport.serializeUser((user, done) => {
  done(null, user.id);
});

app.use(router);


const PORT = process.env.PORT || 3000;


app.get("/", (req,res)=>{
    res.cookie("user","Admin", {maxAge: 600000 *60 ,signed: true});
    console.log(req.session.id);
    req.sessionStore.get(req.session.id, (err, sessionData) => {
        if (err) {
            console.error(err);
        } else {
            console.log(sessionData);
        }
    });
    res.send({msg: "Root"});
});


app.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).send({ message: info.message });
        }
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            return res.send({ message: "Login successful" });
        });
    })(req, res, next);
});


// app.get("/auth/google",passport.authenticate ("google" ,{
//   scope : ["profile","email"]
// });


// app.get("/auth/google/cb",passport.authenticate("google",{
//     failureRedirect: "/"
//   }),
//   (req, res) => {
//     res.send({ msg: "Google login Successful", user: req.user });
//   }
// );


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});