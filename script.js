const ismH1 = document.getElementById("ism");
const famH1 = document.getElementById("fam");
const  yoshH1= document.getElementById("yosh");

let ism=prompt("ism kiriting");
let familya=prompt("familya kiriting");
let yosh=prompt("yosh kiriting");

let javob=prompt("Ismlarini katta harfdami yoki kichik?\n1)katta\n2)kichik");
if(javob ==1){
  ismH1.textContent="1.Ism:"+ ism.toUpperCase();
  famH1.textContent="2.familya:"+ familya.toLocaleUpperCase();
  yoshH1.textContent="3.yosh:"+ yosh;
}else{
  ismH1.textContent="1.ism:"+ism.toLocaleLowerCase();
  famH1.textContent="2.familya:"+fam.toLocaleLowerCase();
  yosh.textContent="3.yosh:"+yosh.toLocaleLowerCase();
}