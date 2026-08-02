import mongoose from "mongoose";

export const createValidator ={
    name:{
        notEmpty: {
            errorMessage: "Name is required",
        }
    },
    password: {
        notEmpty: {
            errorMessage: "Password is required"
        }
    },
    email: {
        optional: true,
        isEmail: {
            errorMessage: "Invalid email address"
        }
    },
    googleId: {
        optional: true
    }
}