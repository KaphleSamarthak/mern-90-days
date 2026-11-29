const skills=["Python", "C", "C++", "JavaScript", "HTML/CSS"]; /*sabbai skills lai ek thau ma array ma rakhim.
                                                    const rakhnu ko karan aaba same nam aarko thau ma nahos vanera ho.
                                                     yesle array ma add garna rokdaina.*/
const skillsList=document.getElementById("skills-list"); /* HTML bata skills-list vanne id ma jun element xa tyo element
                                                        /lai chai skillsList vanne variable le chalauna milxa.*/ 

skills.forEach(function(skill) { /* skills vanne array ma forEach vanne loop lagaim. ani harek item of array 
                                skill vanne variable ma rakhim.*/

    const li=document.createElement("li"); // yesle HTML ma <li> gareko jasto ho.

    li.textContent=skill; // yesle <li>skill</li> gareko jasto ho.

    skillsList.appendChild(li); /* yesle baneko li lai lagera <ul> ma tasidnxa ra 
                                 <ul>
                                <li>skill</li>
                                 garxa*/
});

const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message")

form.addEventListener("submit", function(event){
    event.preventDefault();

    const name= document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();

    if(name==="" || email==="" || message===""){
        formMessage.textContent="Please fill in all the fields";
        formMessage.style.color="#f87171";
    }
    else if(!email.includes("@")){
        formMessage.textContent="Please enter valid email";
        formMessage.style.color="#f87171";
    }
    else{
        formMessage.textContent="Thank you, " + name + "! Message recieved.";
        formMessage.style.color="#4ade80";
        form.reset(); 
    }
});






























