const person={
  name:'Rafik',
  age:30,
  address:'Chittagong',
  profession:'Job_holder',
  income:'30 thousand',
  height:5.3,
  'her_fav_places':['Banderban','khulna','rajshahi',],
}
// console.log(person);

// Dot notation:
// console.log(person.age);

// sl a moloto person object er key income ke rakha hoyeche:
// const sl=person.income;
// console.log(sl)

// bracket notation:
// is been accessed by thrid bracket:
// console.log(person['age']);
const boyos=person['age'];
console.log(boyos);
// to use this  type key where the key is on cotation or hiphen or space:'her_fav_places' we use the third bracket cotation:
const fav=person['her_fav_places'] ;
console.log(fav);

