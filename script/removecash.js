
document.getElementById("minus-money").addEventListener('click',function(event){
event.preventDefault();
const ps=document.getElementById('pinss').value
const pis=parseInt(ps);
   const pins=document.getElementById('Am-number').value;
    const pinsfloat=parseFloat(pins); 
  const minusvalue=document.getElementById('addValue').innerText;
    const minusfloat=parseFloat(minusvalue);
    const cashamount=document.getElementById("Acount-number").value;
   
if(pis===1234){
 
    const minus=minusfloat-pinsfloat;
    console.log(minus);
    document.getElementById('addValue').innerText=minus;

     const contain=document.getElementById('transactions-container')
const p=document.createElement('p');
p.innerText=`minus ${pinsfloat} from ${cashamount} account 
`
contain.appendChild(p);
}
else
{
    console.log("add kora jabe na")
}
})