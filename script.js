/* ========================= */
/* NEURAL ODYSSEY */
/* ULTRA FINAL SCRIPT */
/* ========================= */

/* ========================= */
/* AOS */
/* ========================= */

AOS.init({
    duration:1200,
    once:true
});

/* ========================= */
/* LOADER */
/* ========================= */

window.addEventListener("load",() => {

    const loader =
        document.getElementById(
            "intro-loader"
        );

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },1000);

    },3500);
});

/* ========================= */
/* TITLE ANIMATION */
/* ========================= */

const titleText =
    "Neural Odyssey";

let titleIndex = 0;

function typeTitle(){

    if(titleIndex < titleText.length){

        document.getElementById(
            "typing-title"
        ).innerHTML +=
        titleText.charAt(titleIndex);

        titleIndex++;

        setTimeout(typeTitle,120);
    }
}

typeTitle();

/* ========================= */
/* SEARCH SYSTEM */
/* ========================= */

const searchInput =
    document.getElementById(
        "searchInput"
    );

const timelineItems =
    document.querySelectorAll(
        ".timeline-item"
    );

searchInput.addEventListener(
    "keyup",
    function(){

        const value =
            this.value.toLowerCase();

        timelineItems.forEach(item => {

            if(
                item.innerText
                .toLowerCase()
                .includes(value)
            ){

                item.style.display =
                    "block";
            }

            else{

                item.style.display =
                    "none";
            }
        });
    }
);

/* ========================= */
/* FILTER SYSTEM */
/* ========================= */

const filterButtons =
    document.querySelectorAll(
        ".filter-buttons button"
    );

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            document.querySelector(
                ".active"
            ).classList.remove(
                "active"
            );

            button.classList.add(
                "active"
            );

            const filter =
                button.dataset.filter;

            timelineItems.forEach(item => {

                if(
                    filter === "all" ||
                    item.classList.contains(filter)
                ){

                    item.style.display =
                        "block";

                    item.style.animation =
                        "fadeIn 0.5s ease";
                }

                else{

                    item.style.display =
                        "none";
                }
            });
        }
    );
});

/* ========================= */
/* MODAL SYSTEM */
/* ========================= */

const modal =
    document.getElementById(
        "modal"
    );

function openModal(
    title,
    description,
    image
){

    document.getElementById(
        "modal-title"
    ).innerText = title;

    document.getElementById(
        "modal-description"
    ).innerText = description;

    document.getElementById(
        "modal-image"
    ).src = image;

    modal.style.display = "flex";

    speakResponse(description);
}

function closeModal(){

    modal.style.display = "none";

    speechSynthesis.cancel();
}

window.onclick = function(event){

    if(event.target == modal){

        closeModal();
    }
};

/* ========================= */
/* AI VOICE */
/* ========================= */

function speakResponse(text){

    speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(speech);
}

/* ========================= */
/* CHATBOT */
/* ========================= */

const conversationHistory = [

    {
        role:"system",

        content:
        "You are Neural Assistant inside Neural Odyssey. Explain Artificial Intelligence in futuristic and beginner friendly style."
    }
];

const chatInput =
    document.getElementById(
        "chatInput"
    );

const chatBody =
    document.getElementById(
        "chatBody"
    );

function addMessage(message,className){

    const div =
        document.createElement(
            "div"
        );

    div.className =
        className;

    div.innerHTML =
        message;

    chatBody.appendChild(div);

    chatBody.scrollTop =
        chatBody.scrollHeight;

    return div;
}

/* ========================= */
/* TYPING EFFECT */
/* ========================= */

function typeBotMessage(
    element,
    text
){

    let index = 0;

    function typing(){

        if(index < text.length){

            element.innerHTML +=
                text.charAt(index);

            index++;

            chatBody.scrollTop =
                chatBody.scrollHeight;

            setTimeout(
                typing,
                10
            );
        }
    }

    typing();
}

/* ========================= */
/* SEND MESSAGE */
/* ========================= */

async function sendMessage(){

    const userText =
        chatInput.value.trim();

    if(userText === "")
        return;

    addMessage(
        userText,
        "user-message"
    );

    conversationHistory.push({

        role:"user",

        content:userText
    });

    chatInput.value = "";

    const thinking =
        addMessage(
            "Neural Assistant is thinking...",
            "bot-message"
        );

    try{

        const response =
            await fetch(

            "https://api.groq.com/openai/v1/chat/completions",

            {

                method:"POST",

                headers:{

                    "Content-Type":
                    "application/json",

                    "Authorization":
                    `Bearer ${GROQ_API_KEY}`
                },

                body:JSON.stringify({

                    model:
                    "llama3-70b-8192",

                    temperature:0.7,

                    max_tokens:800,

                    messages:
                    conversationHistory
                })
            }
        );

        const data =
            await response.json();

        const aiReply =
            data.choices[0]
            .message.content;

        thinking.remove();

        const botMessage =
            addMessage(
                "",
                "bot-message"
            );

        typeBotMessage(
            botMessage,
            aiReply
        );

        speakResponse(aiReply);

        conversationHistory.push({

            role:"assistant",

            content:aiReply
        });
    }

    catch(error){

        thinking.innerText =
            "Error connecting to Groq AI.";

        console.log(error);
    }
}

/* ========================= */
/* ENTER KEY */
/* ========================= */

chatInput.addEventListener(
    "keypress",
    e => {

        if(e.key === "Enter"){

            sendMessage();
        }
    }
);

/* ========================= */
/* VOICE COMMAND SYSTEM */
/* ========================= */

document.getElementById(
    "voiceBtn"
).addEventListener(
    "click",
    () => {

        const recognition =
            new (

                window.SpeechRecognition ||

                window.webkitSpeechRecognition

            )();

        recognition.lang =
            "en-US";

        recognition.start();

        speakResponse(
            "Listening for command"
        );

        recognition.onresult =
        function(event){

            const transcript =
                event.results[0][0]
                .transcript
                .toLowerCase();

            if(
                transcript.includes("search")
            ){

                let query =
                    transcript.replace(
                        "search",
                        ""
                    );

                searchInput.value =
                    query;

                searchInput.dispatchEvent(
                    new Event("keyup")
                );

                speakResponse(
                    "Searching timeline"
                );
            }

            else if(
                transcript.includes(
                    "open gpt"
                )
            ){

                openModal(

                    "Generative AI",

                    "Large Language Models transformed Artificial Intelligence forever.",

                    "assets/images/gpt.png"
                );
            }

            else if(
                transcript.includes(
                    "open deep learning"
                )
            ){

                openModal(

                    "Deep Learning Revolution",

                    "Deep Learning changed Computer Vision and AI forever.",

                    "assets/images/deep-learning.png"
                );
            }

            else if(
                transcript.includes(
                    "open future ai"
                )
            ){

                openModal(

                    "Future AI",

                    "Artificial General Intelligence may redefine civilization.",

                    "assets/images/future-ai.png"
                );
            }

            else{

                speakResponse(
                    "Command not recognized"
                );
            }
        };
    }
);

/* ========================= */
/* PARTICLES */
/* ========================= */

tsParticles.load("particles-js",{

    background:{
        color:"#020617"
    },

    fpsLimit:60,

    particles:{

        number:{
            value:100
        },

        color:{
            value:"#00ffff"
        },

        links:{
            enable:true,
            color:"#00ffff",
            opacity:0.2,
            distance:150
        },

        move:{
            enable:true,
            speed:1
        },

        size:{
            value:3
        },

        opacity:{
            value:0.5
        }
    }
});

/* ========================= */
/* CANVAS NEURAL NETWORK */
/* ========================= */

const canvas =
    document.getElementById(
        "neuralCanvas"
    );

const ctx =
    canvas.getContext("2d");

canvas.width =
    window.innerWidth;

canvas.height =
    window.innerHeight;

const neuralParticles = [];

for(let i = 0; i < 100; i++){

    neuralParticles.push({

        x:
        Math.random() *
        canvas.width,

        y:
        Math.random() *
        canvas.height,

        radius:
        Math.random() * 2 + 1,

        dx:
        (Math.random() - 0.5),

        dy:
        (Math.random() - 0.5)
    });
}

function animateNetwork(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    neuralParticles.forEach(
        particle => {

        particle.x +=
            particle.dx;

        particle.y +=
            particle.dy;

        if(
            particle.x < 0 ||
            particle.x > canvas.width
        ){

            particle.dx *= -1;
        }

        if(
            particle.y < 0 ||
            particle.y > canvas.height
        ){

            particle.dy *= -1;
        }

        ctx.beginPath();

        ctx.arc(

            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            "#00ffff";

        ctx.fill();
    });

    for(
        let a = 0;
        a < neuralParticles.length;
        a++
    ){

        for(
            let b = a;
            b < neuralParticles.length;
            b++
        ){

            let dx =
                neuralParticles[a].x -
                neuralParticles[b].x;

            let dy =
                neuralParticles[a].y -
                neuralParticles[b].y;

            let distance =
                Math.sqrt(
                    dx*dx + dy*dy
                );

            if(distance < 120){

                ctx.beginPath();

                ctx.moveTo(

                    neuralParticles[a].x,

                    neuralParticles[a].y
                );

                ctx.lineTo(

                    neuralParticles[b].x,

                    neuralParticles[b].y
                );

                ctx.strokeStyle =
                    "rgba(0,255,255,0.08)";

                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(
        animateNetwork
    );
}

animateNetwork();

/* ========================= */
/* THREE JS */
/* ========================= */

const threeContainer =
    document.getElementById(
        "three-container"
    );

const scene =
    new THREE.Scene();

const camera =
    new THREE.PerspectiveCamera(

        75,

        threeContainer.clientWidth /
        threeContainer.clientHeight,

        0.1,

        1000
    );

camera.position.z = 5;

const renderer =
    new THREE.WebGLRenderer({

        antialias:true,
        alpha:true
    });

renderer.setSize(

    threeContainer.clientWidth,

    threeContainer.clientHeight
);

renderer.setPixelRatio(
    window.devicePixelRatio
);

threeContainer.appendChild(
    renderer.domElement
);

/* ========================= */
/* AI CORE */
/* ========================= */

const geometry =
    new THREE.IcosahedronGeometry(
        1.5,
        2
    );

const material =
    new THREE.MeshStandardMaterial({

        color:0x00ffff,

        emissive:0x00ffff,

        emissiveIntensity:1,

        wireframe:true
    });

const aiCore =
    new THREE.Mesh(
        geometry,
        material
    );

scene.add(aiCore);

/* ========================= */
/* GLOW SPHERE */
/* ========================= */

const glowGeometry =
    new THREE.SphereGeometry(
        2.2,
        64,
        64
    );

const glowMaterial =
    new THREE.MeshBasicMaterial({

        color:0xff00ff,

        transparent:true,

        opacity:0.08
    });

const glowSphere =
    new THREE.Mesh(

        glowGeometry,

        glowMaterial
    );

scene.add(glowSphere);

/* ========================= */
/* LIGHTING */
/* ========================= */

const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        0.5
    );

scene.add(ambientLight);

const pointLight =
    new THREE.PointLight(
        0x00ffff,
        3
    );

pointLight.position.set(
    5,
    5,
    5
);

scene.add(pointLight);

const purpleLight =
    new THREE.PointLight(
        0xff00ff,
        2
    );

purpleLight.position.set(
    -5,
    -5,
    5
);

scene.add(purpleLight);

/* ========================= */
/* THREE PARTICLES */
/* ========================= */

const particlesGeometry =
    new THREE.BufferGeometry();

const particlesCount = 2500;

const posArray =
    new Float32Array(
        particlesCount * 3
    );

for(let i = 0; i < particlesCount * 3; i++){

    posArray[i] =
        (Math.random()-0.5) * 25;
}

particlesGeometry.setAttribute(

    "position",

    new THREE.BufferAttribute(
        posArray,
        3
    )
);

const particlesMaterial =
    new THREE.PointsMaterial({

        size:0.02,

        color:0x00ffff
    });

const particlesMesh =
    new THREE.Points(

        particlesGeometry,

        particlesMaterial
    );

scene.add(particlesMesh);

/* ========================= */
/* MOUSE INTERACTION */
/* ========================= */

let mouseX = 0;
let mouseY = 0;

document.addEventListener(
    "mousemove",
    event => {

        mouseX =
            (event.clientX /
            window.innerWidth - 0.5);

        mouseY =
            (event.clientY /
            window.innerHeight - 0.5);
    }
);

/* ========================= */
/* ANIMATION */
/* ========================= */

function animateThree(){

    requestAnimationFrame(
        animateThree
    );

    aiCore.rotation.x += 0.003;

    aiCore.rotation.y += 0.005;

    glowSphere.rotation.y -= 0.002;

    particlesMesh.rotation.y += 0.0008;

    particlesMesh.rotation.x += 0.0003;

    camera.position.x +=
        (mouseX * 2 - camera.position.x)
        * 0.02;

    camera.position.y +=
        (-mouseY * 2 - camera.position.y)
        * 0.02;

    camera.lookAt(scene.position);

    renderer.render(
        scene,
        camera
    );
}

animateThree();

/* ========================= */
/* RESPONSIVE */
/* ========================= */

window.addEventListener(
    "resize",
    () => {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

        camera.aspect =
            threeContainer.clientWidth /
            threeContainer.clientHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(

            threeContainer.clientWidth,

            threeContainer.clientHeight
        );
    }
);