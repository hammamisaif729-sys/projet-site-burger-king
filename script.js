function est_vide(champ){
    return champ.value== "";
}

function alpha(champ){
    for(let i= 0; i<champ.length; i++){
        if(champ[i].toUpperCase()<"A" || champ[i].toUpperCase()>"Z"){
            return false;
        }
    }
    return true;
}

function numeric(champ){
    for(let i= 0; i<champ.length; i++){
        if(champ[i]<"0" || champ[i]>"9"){
            return false;
        }
    }
    return true;
}

function verifmail(champ){
    let nb1=0;
    let nb2= 0;
    for(let i= 0; i<champ.length; i++){
        if(champ[i]=="@"){
            nb1++;
        }
        if(champ[i]=="."){
            nb2++;
        }
    }
    return (nb1== 1 && nb2== 1);
}


function test(){
let prenom= document.getElementById('prenom');
let nom= document.getElementById('nom');
let mail= document.getElementById('mail');
let mdp= document.getElementById('password');
let tel= document.getElementById('telephone');
let btn= document.getElementById('btn');

if(est_vide(prenom)){
    alert("veiller remplir le champ prenom");
}

else if(est_vide(nom)){
    alert("veiller remplir le champ nom");
}

else if(est_vide(mail)){
    alert("veiller remplir le champ mail");
}

else if(est_vide(mdp)){
    alert("veiller remplir le champ mot de passe");
}

else if(est_vide(tel)){
    alert("veiller remplir le champ telephone");
}

else if(!alpha(prenom)){
    alert("Le champ prenom ne comporte que des lettres alphabétiques");
}

else if(!alpha(nom)){
    alert("Le champ nom ne comporte que des lettres alphabétiques");
}

else if(!numeric(tel)){
    alert("Le champ telephone ne comporte que des chiffres");
}

else if(tel.value.length !=8){
    alert("le champ tel doit comporter 8 chiffres");
}

else if(!verifmail(mail.value)){
    alert("le champ mail doit etre sous la forme '-----@-----.---'");
}
}