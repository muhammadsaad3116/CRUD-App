import express from 'express';

const app = express()
app.use(express.json());

let userArr = [
     {
            name: "Muhammad Saad",
            email: "muhammadsaad@gmail.com",
            age: "22",
            Course: "Web & App Development",
            id: 1
        },
     {
            name: "Zain Ul Abdin",
            email: "zainulabdin@gmail.com",
            age: "20",
            Course: "Digital Marketing",
            id: 2
        },
     {
            name: "Abdul Rehman",
            email: "abdulrehman@gmail.com",
            age: "25",
            Course: "AI & Media Science",
            id: 3
        },
];

// test 
app.get("/", (req , res) => {

    res.status(200).send("welcome to the server")
})

// update user
app.put("/users/:id", (req, res) => {

    const id  = req.params.id 
    console.log("id -->", id);

    console.log("req body -->", req.body);
    
    
    userArr = userArr.map((user) => {

    if(user.id == id){
        console.log("if condition true haii");
        
        return user = req.body
    }

    return user
})
    
    res.status(200).json({
        status:"true",
        message:"user updated successfully!"
    })
})


// delete user
app.delete("/users/:id", (req, res) => {

    const id = req.params.id;

   userArr = userArr.filter((user) => user.id != id);
    res.status(200).json({
        status:"true",
        message:"user deleted successfully!"
    })
})


// add user
app.post("/users", (req, res) => {

    const body = req.body;
    
    userArr.push(body)
    res.status(200).json({
        status:"true",
        message:"user add successfully!"
    })
})


// get all user
app.get("/users", (req, res) => {

    res.status(200).json({
        status:"true",
        message:"users retrieve successfully!",
        data:userArr
    })
})


app.listen(3000, () =>{
    console.log("server is listening on port 3000");
    
})