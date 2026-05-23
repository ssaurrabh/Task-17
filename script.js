
let divi = (inp1, inp2)=>{
    return new Promise((resolve,reject)=>{
        if(inp2 === 0){
        reject("Infinity, the second number is 0");
    }else{
        let resa = inp1/inp2;
        resolve(`The result is: ${resa}`);
    }
    })
}



divi(20,10).then((data)=>{
    console.log("success:", data);
}).catch((err)=>{
    console.log("Failed as the second number is 0");
})


divi(15,0).then((data)=>{
    console.log("Success");
}).catch((err)=>{
    console.log("failed as the result is",err);
    
})


divi(198,3).then((data)=>{
    console.log("Success", data);
}).catch((err)=>{
    console.log("Failed");
})


divi(847,4).then((data)=>{
    console.log("Success", data);
}).catch((err)=>{
    console.log("failed");
})


divi(149,7).then((data)=>{
    console.log("Success", data);
}).catch((err)=>{
    console.log("Failed");
    
})


// let res = new Promise(function (resolve, reject) {
//     let inp1 = prompt("Enter first number")
//     let inp2 = prompt("Enter second number")
//     let resa = inp1/inp2

//     if (inp2 == 0) {
//         reject("The second number entered is 0 hence its not divisible")

//     } else {
//         resolve("the number got divided")
//     }
// })

// res.then((data) => {
//     console.log("success", data);
// }).catch((err) => {
//     console.log("You got infinity", err);
// })