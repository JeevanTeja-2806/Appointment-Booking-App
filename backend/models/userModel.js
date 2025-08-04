import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique:true},
    password: {type: String, required: true},
    image: {type: String, default: "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgaWQ9IlNWR1JlcG9fYmdDYXJyaWVyIiBzdHJva2Utd2lkdGg9IjAiPjwvZz48ZyBpZD0iU1ZHUmVwb190cmFjZXJDYXJyaWVyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjwvZz48ZyBpZD0iU1ZHUmVwb19pY29uQ2FycmllciI+IDxjaXJjbGUgY3g9IjEyIiBjeT0iOSIgcj0iMyIgc3Ryb2tlPSIjNmI2YjZiIiBzdHJva2Utd2lkdGg9IjEuNSI+PC9jaXJjbGU+IDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIiBzdHJva2U9IiM2YjZiNmIiIHN0cm9rZS13aWR0aD0iMS41Ij48L2NpcmNsZT4gPHBhdGggZD0iTTE3Ljk2OTEgMjBDMTcuODEgMTcuMTA4NSAxNi45MjQ3IDE1IDExLjk5OTkgMTVDNy4wNzUyMSAxNSA2LjE4OTkxIDE3LjEwODUgNi4wMzA3NiAyMCIgc3Ryb2tlPSIjNmI2YjZiIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48L3BhdGg+IDwvZz48L3N2Zz4="},
    address: {type: Object, default: {line1: '', line2: ''}},
    gender: {type:String, default: "Not Selected"},
    dob: {type: String, default:"Not Selected"},
    phone: {type: String, default:"0000000000"}
},{minimize: false})

const userModel = mongoose.models.user || mongoose.model('user', userSchema)


export default userModel
