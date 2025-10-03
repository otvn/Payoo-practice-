document.getElementById("login-btn").addEventListener('click',function(event){
   event.preventDefault();
   const accountNumber=document.getElementById("Acount-number").value;
   const pin=document.getElementById("pin").value;
   if(accountNumber.length===11){
      if(parseInt(pin)===1234){
         window.location.href="./login.html"
      }
      else{
         console.log("thik nai")
      }
   }
   else{
      console.log("no")
   }
})