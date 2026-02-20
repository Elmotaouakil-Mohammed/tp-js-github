const notes = [12, 8, 15, 10, 7];
let moyenne = 0;
let meilleurNote = notes[0];
let countAdmis = 0;

// calculer la moyenne
notes.forEach((note) => {
  moyenne += note;
});

moyenne /= notes.length;
console.log(`La moyenne des notes est: ${moyenne.toFixed(2)}`);

// la meilleur note
notes.forEach((note) => {
  if (note > meilleurNote) {
    meilleurNote = note;
  }
});

console.log(`La meilleur note est: ${meilleurNote}`);

// le nombres des notes superieur a 10
notes.forEach((note) => {
  if (note >= 10) {
    countAdmis++;
  }
});

console.log(`le nombres des notes superieur a 10 est: ${countAdmis}`);