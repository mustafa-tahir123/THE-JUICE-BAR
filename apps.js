//User Inputs


let Juicetype = prompt ("Enter Juice Type (Orange, Apple, Mango,)");
let SizeofGlass = prompt ("Enter Glass Size(Small, Medium, Large)");
let ExtraSugarorNoSugar = prompt ("Extra Sugar or No Sugar");
let totalPrice = 0;

if (Juicetype == "Orange"){
      totalPrice += 150
}else if (Juicetype == "Apple"){
      totalPrice += 120
}else if (Juicetype == "Mango"){
       totalPrice+= 100
}


if (SizeofGlass == "Small"){
      totalPrice+= 50
}else if (SizeofGlass == "Medium"){
      totalPrice += 100
}else if (SizeofGlass == "Large"){
      totalPrice += 150
}

if(ExtraSugarorNoSugar == "Extra Sugar"){
    totalPrice+=20
}else{
    totalPrice+=0
}

console.log("you Ordered");
console.log("Flavour;" + Juicetype);
console.log("Glass Size;" + SizeofGlass);
console.log("Extra Sugar;" + ExtraSugarorNoSugar);
console.log("YOUR TOTAL BILL WILL BE ;"+ totalPrice);


