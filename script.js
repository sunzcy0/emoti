const emotionSad = [
    ""
]; // Array de versos para tristeza
const emotionHappy = [

]; // Array de versos para felicidad
const emotionAngry = [

]; // Array de versos para enojo
const emotionAnxious = [

]; // Array de versos para ansiedad

function getVerse() {
  const feelingInput = document.getElementById('submitFeeling').value.toLowerCase();

  if (feelingInput.includes('triste') || feelingInput.includes('deprimido')) {
    displayVerse(emotionSad);
  } else if (feelingInput.includes('feliz') || feelingInput.includes('contento')) {
    displayVerse(emotionHappy);
  } else if (feelingInput.includes('enojado') || feelingInput.includes('furioso')) {
    displayVerse(emotionAngry);
  } else if (feelingInput.includes('ansioso') || feelingInput.includes('nervioso')) {
    displayVerse(emotionAnxious);
  } else {
    document.getElementById('verseDisplay').innerText = "No reconozco ese sentimiento. Intenta con 'triste', 'feliz', 'enojado' o 'ansioso'.";
  }

}

