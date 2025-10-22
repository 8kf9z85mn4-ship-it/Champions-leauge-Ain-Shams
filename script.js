function generatePlayerInputs() {
  const numPlayers = document.getElementById("numPlayers").value;
  const fieldsDiv = document.getElementById("playerNamesFields");
  fieldsDiv.innerHTML = "";
  for (let i = 0; i < numPlayers; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.name = "playerName" + (i+1);
    input.placeholder = "اسم اللاعب رقم " + (i+1);
    input.required = true;
    fieldsDiv.appendChild(input);
  }
  document.getElementById("savePlayersBtn").style.display = "inline-block";
}

document.getElementById("playerForm").onsubmit = function(e) {
  e.preventDefault();
  const inputs = document.querySelectorAll("#playerNamesFields input");
  let names = [];
  inputs.forEach(input => {
    if (input.value.trim() !== "") {
      names.push(input.value.trim());
    }
  });
  document.getElementById("playersList").innerHTML =
    "<b>قائمة اللاعبين:</b><br>" + names.map((n,i)=> (i+1)+". "+n).join("<br>");
};