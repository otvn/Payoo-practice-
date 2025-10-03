document.getElementById('transactions-money').addEventListener('click',function(event){
    console.log('onti');
    event.preventDefault();
    const transactions=document.getElementById('Acount-number').value;

    const transPin=document.getElementById('pin3').value;
    const transpinint=parseInt(transPin);

    const number=document.getElementById('transactions-number').value;
    const numberfloat=parseFloat(number);
    const spanv=document.getElementById('addValue').innerText;
    const spanvfloat=parseFloat(spanv);
    
    if(numberfloat<0){
        alert("log in kora jabe na");
        return;
    }
if(transactions.length=11){
if(transpinint===1234){
    if(spanvfloat>numberfloat){
      const sum=spanvfloat-numberfloat;
      document.getElementById('addValue').innerText=sum 
    }
    else{
        console.log('no');
    }
}
}

    
})