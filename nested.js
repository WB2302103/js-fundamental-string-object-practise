const computer={
  brand:'Lenovo',
  HDD:'512gb',
  monitor:'Hikvision',
//   to declare another object in object is called nested object:
un:{
//   then same as key value:
color:'Black',
Display_size:{
  size:'5.3foot',
 Width:['13','14','15','16']
},


}

}
// console.log(computer);
// // console.log(computer.un.color);
// console.log(computer.un.Display_size.size);
// //  changing value in nested
// computer.un.Display_size='25inch';
// console.log(computer.un.Display_size.size);

console.log(computer.un.Display_size.Width[0]);
//it mainly used to change the index in the array:
computer.un.Display_size.Width[0]=45;
console.log(computer.un.Display_size.Width[0]);
// deletion operation:
delete computer.price;
console.log(computer);
// to add 
computer.price=10000;
console.log(computer);