//var product = {
//				Id		: 10001,
//				Name	: "Demo",
//				Price	: "$5",
//				Stock	: "D&D",
//};

//console.log("ID 	:		" ,product.Id);
//console.log("Name	:		" ,product.Name);
//console.log("Price	:		" ,product.Price);
//console.log("Stock	:		" ,product.Stock);



const user = {
  name: 'Alice',
  age: 25,
  greet(name) {
    console.log(`Hi, I'm ${this.age}`);
  }
};

console.log(user.greet('Developer'));
