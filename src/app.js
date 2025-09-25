let who=[
  "Husband Asks-",
  "Wife Asks-",
  "Boyfriend Asks-",
  "Girlfriend Asks-"
]
let action=["If today were the last day we'd see each other, how would we spent it?",
  "What would you say to me if you only had 30 seconds left to talk?",
  "What do you remember most about our first date?"
]
let what=["If our love was a food dish, what would it be?",
  "Am I still the same person you fell in love with?",
  "How does my personality complement yours?"
]
let where=["What makes us special as a couple?",
  "What specific part of me do you never want to change?",
  "If you could do it all over again, would you choose me?",
  "What was the first impression of me, and is it still the same?"
]
function generatorExcuse(){
  let whoRandom=who[Math.floor(Math.random()*who.length)];
  let actionRandom=action[Math.floor(Math.random()*action.length)];
  let whatRandom=what[Math.floor(Math.random()*what.length)];
  let whereRandom=where[Math.floor(Math.random()*where.length)];

  let excuse=`My Question: ${whoRandom} ${actionRandom} ${whatRandom} ${whereRandom}.`;
  document.getElementById ("excuse") .innerHTML=excuse;
}
window.unload=generatorExcuse;
document
.getElementById ("generateBtn")
.addEventListener("click",generatorExcuse)