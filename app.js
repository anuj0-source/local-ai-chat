import express from "express"
import ollama from "ollama";
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app=express();

const PORT=3000;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.render("ai-page");
});

app.get("/ai",async (req,res)=>{
    try{
        res.render("ai-page");
    }catch(err){
        console.log(err.message);
    }
});

app.get("/api/models", async(req,res)=>{
    try{
        const list=await ollama.list();
        console.log(list.models)
        res.send(list.models);
    }catch(err){
        console.log(err.message);
    }
});

app.post("/ai/chat",async (req,res)=>{

    try{
        const query=req.body.query;
        const modelToUse=req.body.model || req.body.ollama;

        if (!modelToUse) {
            return res.status(400).send("Model is required");
        }

        if (!query || !query.trim()) {
            return res.status(400).send("Query is required");
        }

        const response = await ollama.chat({
            model: modelToUse,
            messages: [{ role: 'user', content: query }],
        })

        res.send( response.message.content);
    }catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }

})

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});
