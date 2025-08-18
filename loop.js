const mobile={
    brand:'Samsung',
    price:25000,
    color:'Black',
    camera:'12mp'
}
// console.log(mobile);
// using for loop:
// for off is in array
// for in is used in string
// for( const key in mobile)
// {
//     //  console.log(key);
//     //  to  show value we use []third bracket
//      console.log(mobile[key]);
// }
// // it's for to show the value which present in mobile object
// for(const value in mobile)
// {
//      console.log(mobile[value]);
// }
// it Object it shows like and array list
const keys=Object.keys(mobile);
console.log(keys);
for(const key of keys){
    console.log(key,':',mobile[key]);

}

