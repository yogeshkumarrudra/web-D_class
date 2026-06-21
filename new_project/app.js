const app = require("express");
const app = express();
const port = 3000;

const log = require("./middleware/log.js")


app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(log);
app.use("/gold", gold)



app.listen(3000,()=>{
    console.log(`server is runnig on the ${port}`);
    
})