const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];


/*
  1)cicliamo sull'array
  2)nel for creiamo gli elementi html in cui metteremo le proprietà degli oggetti
        2.1) creiamo il div container della card
        2.2) creiamo il container dell'immagine figlio del container della card
        2.3) creiamo l'immagine, gli mettiamo il source e appendiamo al container dell'immagine
        2.4) creiamo il container del testo che va appeso al container della card
        2.5) creiamo h3 e p che vanno appesi al container del testo
  3)appendiamo tutto al contenitore .card-container
*/


const teamContainer = document.querySelector(".team-container")


for (let i = 0; i < teamMembers.length; i++) {//cicliamo sull'array

  const teamCard = document.createElement("div");//creiamo il div container della card singola
  teamCard.classList.add("team-card", "col-4", "py-2")//aggiungiamo la classe al div

  const contentCard = document.createElement("div")//creiamo un div per il contenuto delle card
  contentCard.classList.add("content-Card", "row", "g-0", "bg-black", "text-white")
  teamCard.appendChild(contentCard);
  
  /*
  const containerImg = document.createElement("div");//creiamo il div per contenere l'img
  containerImg.classList.add("container-img", "col-4", "p-0")//aggiungiamo la classe al div
  contentCard.appendChild(containerImg);
  */

  const teamImg = document.createElement("img");//creiamo il tag img
  teamImg.classList.add("col-4")
  teamImg.setAttribute("style", "width:100px ; height:100px")
  teamImg.src = teamMembers[i].img;//il contenuto del tag img sarà il contenuto della chiave img
  contentCard.appendChild(teamImg);


  const textCard = document.createElement("div")//creiamo il div container per il testo della card
  textCard.classList.add("text-card", "col-8", "p-2")//aggiungiamo la classe al div

  const memberName = document.createElement("h3")//creiamo l'elemento h3 per il nome delle persone
  memberName.setAttribute("style", "font-size:large ; font-weight:800")
  memberName.classList.add("mb-1")
  memberName.innerText = teamMembers[i].name //il valore sarà preso dalla chiave "name"

  const memberRole = document.createElement("p")//creiamo l'elemento p per il ruolo delle persone
  memberRole.setAttribute("style", "font-size:small")
  memberRole.classList.add("mb-2")
  memberRole.innerText = teamMembers[i].role //il valore sarà preso dalla chiave "role"

  const memberEmail = document.createElement("a")//creiamo l'elemento per l'email
  memberEmail.innerText = teamMembers[i].email //il valore sarà preso dalla chiave "email"
  memberEmail.classList.add("text-primary")

  textCard.appendChild(memberName);//appendiamo alla card memberName,role e email
  textCard.appendChild(memberRole);//
  textCard.appendChild(memberEmail);//

  contentCard.appendChild(textCard);//appendiamo alla card il div di testo
  teamCard.appendChild(contentCard);

  teamContainer.appendChild(teamCard);//appendiamo al container la card
}