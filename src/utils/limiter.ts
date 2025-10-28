import rateLimit from "express-rate-limit";

const msgLimiter = rateLimit({
    windowMs: 5*1000,
    max:2,
    message:"Ranting too fast, please slow down ",
    headers:true,
    standardHeaders:true,
    legacyHeaders:false,
})

export default msgLimiter;