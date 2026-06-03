const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let leads = [];

app.get("/api/leads", (req, res) => {
    res.json(leads);
});

app.post("/api/leads", (req, res) => {

    const lead = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        source: req.body.source,
        status: "New",
        notes: req.body.notes
    };

    leads.push(lead);

    res.json(lead);
});

app.put("/api/leads/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const lead = leads.find(l => l.id === id);

    if(lead){
        lead.status = req.body.status;
        res.json(lead);
    }
});

app.delete("/api/leads/:id", (req,res)=>{

    const id = parseInt(req.params.id);

    leads = leads.filter(
        lead => lead.id !== id
    );

    res.json({
        message:"Lead Deleted"
    });
});

app.listen(3000,()=>{
    console.log(
        "Server running on port 3000"
    );
});