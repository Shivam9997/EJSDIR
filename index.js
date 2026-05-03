const  express = require("express")
const app = express();

// console.dir(app)

const  port = 8080;

app.set("view engine","ejs")

app.get("/",(req,res) =>{
    res.render("home");
    })

    app.get("/ig/:username", (req,res)=>{
        const follower = ["shivam", "rohan", "bob", "rohanb" ]
        let { username } = req.params;
            res.render("instagram", { username,follower})
    });

app.get("/rolldice",(req,res) =>{
    let diceval= Math.floor(Math.random() * 6)+1 ;
    res.render("rolldice", {diceval});
})
app.listen(port, () =>{
    console.log(`app listening on port ${port}`);
})