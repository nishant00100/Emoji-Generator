let emoji = document.querySelector(".emoji")
let result;
async function fetchEmoji() {
    let response = await fetch(`https://emoji-api.com/emojis?access_key=abe0940cc25667a6f7f3f7d88b6c022057eecb61`);
    result = await response.json();
}
fetchEmoji();

emoji.addEventListener('click', (e) => {
    let random = Math.floor(Math.random() * result.length);
    console.log(result[230].character);
    emoji.innerHTML = result[random].character;
    document.querySelector(".desc").innerHTML =  result[random].unicodeName.substring(5, result[random].unicodeName.length);
})