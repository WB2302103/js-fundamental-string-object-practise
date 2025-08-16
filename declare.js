const pen={
 brand:'eco',
 price:10,
 color:'Black',
}
//without assiging it will empty array {}
const pencil=new Object();
console.log(pencil)
// assiging array is :
// it will give value
const pencil2=new Object(pen);
console.log(pencil2)