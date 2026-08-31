checkmarks=(marks)=>{
    return new Promise((resolve,reject)=>{
        if(marks>=50){
            resolve("you are pass");
        }
        else{
            reject("you are failed")
        }
    })
}
checkmarks(66).then((msg)=>console.log(msg))
.catch((msg)=>console.log(msg))

const checkCredentials = (username, password) => {
  return new Promise((resolve, reject) => {
    if (username === "hello" && password === "1234") {
      resolve("useranme and password matches correctly");
    } else {
      reject("username and password does'nt matches");
    }
  });
};
checkCredentials("hello", "1234").then((msg) => console.log(msg))
  .catch((msg) => console.log(msg));

const Money = (balance, withdrawamount) => {
  return new Promise((resolve, reject) => {
    if (withdrawamount > balance) {
      reject("not possible");
    } else {
      const Balance = balance - withdrawamount;
      resolve(Balance);
    }
  });
};
Money(5000, 2500).then((Balance) => console.log(`Withdrawal successful balance ${Balance}`))
  .catch((msg) => console.log(`Transaction failed: ${msg}`));
