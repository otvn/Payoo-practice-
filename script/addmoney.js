document.getElementById('add-money').addEventListener('click',function(event){
    console.log("onti")
event.preventDefault();
const amount=document.getElementById('Amount-number').value;
const acount=document.getElementById('Acount-number').value;

const convertedamount=parseFloat(amount)
const pin=document.getElementById('pin').value;
const pinInt=parseInt(pin);
const foradd=document.getElementById('addValue').innerText;
const add=parseFloat(foradd);
const bank=document.getElementById('selectBank').value;
if(pinInt===1234){
const amounts=convertedamount+add;
document.getElementById('addValue').innerText=amounts;
const contain=document.getElementById('transactions-container')
transhisTitle.style.display='block';
const div=document.createElement('div');
div.classList.add("bg-red-400");
div.innerHTML=`
<h1 class="text-yellow-400 " >Added money from ${bank}<h1>
<p>Amount Number:${amount}</p>
<p>Account Number:${acount}</p>

`
contain.appendChild(div);

}
else{
    console.log("add kora jabe na");
}
})