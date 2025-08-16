const person={
  name:'Rafik',
  age:30,
  address:'Chittagong',
  profession:'Job_holder',
  income:'30 thousand',
  height:5.3,
  'her_fav_places':['Banderban','khulna','rajshahi',],
}
console.log(person);
//  we also use this dot notation to update the key value which present in object
person.name='kalam';
console.log(person);
// also we do this using third bracket esily:
let hg=person['height']=5.8;
console.log(hg);
let newfv=person['her_fav_places']=['bogora','rajsahi','khulna'];
console.log(newfv);
// keyname short:
let KeyName='profession';
console.log(person[KeyName]);