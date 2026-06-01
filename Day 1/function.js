/*function sum(a,b){
    return a+b
}
console.log(sum(4,6))

const sum=(a,b)=>{
    return a+b
}
console.log(sum(14,6))

const sum=(a,b)=>a+b
console.log(sum(14,6))*/

c=0
function prime(a){
    for(let i=1;i<=a;i++){
        if (a%i==0)
            c++
    }
    if (c==2){
        console.log(a,"is a prime no")
    }
    else{
        console.log(a," is not prime")
    }
}
s=prime(11)