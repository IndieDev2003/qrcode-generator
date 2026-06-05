import express from "express";
import type {Request,Response} from 'express'
import QRCode from "qrcode";

const app = express();

app.get("/", async (req: Request, res: Response) => {
  res.send("hello");
});

app.get('/qr', async (req: Request, res: Response) => {
    const text = 'https://github.com';

    res.setHeader("Content-Type","image/png")
    await QRCode.toFileStream(res,text,{width:300})
    
})

app.listen(3000, () => console.log("Server running on Port 3000"));
