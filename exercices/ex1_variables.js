function infosEtudiant(nom, note){
    if(note>=10){
        console.log(`L'élève ${nom} a obtenu la note de ${note}/20, il est admis`);
    }else{
        console.log(`L'élève ${nom} a obtenu la note de ${note}/20, il est ajourné`);
    }
}

infosEtudiant("Mohammed",15)