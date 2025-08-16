// let subject='Math';
// let book='math';
// if(subject===book)
// {
//     console.log("AMi porbo");
// }
// else {
//     console.log("Ai no poirjom");
// }
// this will give wrong asnwer
// reason is string is case
// sensitive
// so that we have to use toUpperCase() or lowercase()
// it's mainly use for to compare two strings is upper case or lower case
// let subject='Math';
// let book='math';
// if(subject.toUpperCase()===book.toUpperCase())
// {
//     console.log("AMi porbo");
// }
// else{
//     console.log("Ai no poirjom");
// }
// const madrasah='Kamale ishqe Mustafa(S.M)';
// console.log(madrasah);
// console.log(madrasah.toUpperCase());
// console.log(madrasah.toLocaleLowerCase());
// let school='c da';
// let madrasah='km'
// console.log(school);
// if(school===madrasah)
// {
//     console.log("Ami jabo");
// }
// else{
//     console.log("Ami jabonah");
// }
// to solve this error we have to use trim it take overall space i mean blank
// write this code
 let school='c da';
let madrasah='km'
console.log(school);
if(school.trim===madrasah.trim)
{
    console.log("Ami jabo");
}
else{
    console.log("Ami jabonah");
}