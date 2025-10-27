console.log("Hello World!");

let amount = 50000

let pinCode = 5555
let userEnter = prompt("Enter your pin")
if (userEnter == pinCode){
let nikalne = prompt("Paise nikalne aye ho? yes or no me jawab dou")
    if (nikalne == "yes"){
 let withdraw = prompt("Kitne nikalne aye ho ?")
 
    if (withdraw < amount){
        amount = amount - withdraw
        console.log("Your amount left after withdraw is ",amount)
    }
    else if (withdraw > amount){
        console.log("Insufficient balance")
    }
    }
    else{
    console.log("phr kyu aye ho bhaeee khama khayi time waste kr rhe ho ajeeb!")
}

}else{
    console.log("Wrong pin code !");
    
}