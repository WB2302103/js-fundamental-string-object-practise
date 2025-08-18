const computer={
 brand:'Lenovo',
 price:100000,
 prcessor:'Intel',
 hdd:'512gb',
 monitor:'hp',

}
// to see the all key name we use Object only
const keys=Object.keys(computer);
console.log(keys);
delete computer.brand
// delete works only for key value
console.log(computer);
// it's for  values
let values=Object.values(computer);
console.log(values);