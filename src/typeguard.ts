

//typegaurd
type Alpha= number | string
const add=(num1:Alpha, num2:Alpha)=>{
  if(typeof num1 ==="number" && num2==="number"){
    return num1 + num2
  }else{
    num1.toString() + num2.toString()
  }
}
add(3,5)

// in guard
type normalUser={
    name:string,
    
}
type AdminUser={
    name:string,

}