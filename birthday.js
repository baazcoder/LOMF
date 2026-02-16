// 1. The main controller for the sequence
window.onload = function() {
    const fill = document.getElementById('fill');
    const status = document.getElementById('loading-status');
    const loadingContainer = document.querySelector('.age-loading-container');
    const cakeZone = document.getElementById('cake-cutting-zone');
    
    // --- STEP 1: PROGRESS BAR LOGIC ---
    let width = 0;
    const loadingInterval = setInterval(() => {
        if (width >= 100) {
            clearInterval(loadingInterval);
            status.innerText = "Asees v19.0 successfully installed! ✅";
            
            setTimeout(() => {
                loadingContainer.style.display = 'none';
                cakeZone.style.display = 'block';
                // Trigger cutout generation once cake is shown
                generateCutouts(); 
            }, 1000);
        } else {
            width++;
            fill.style.width = width + '%';
            if(width === 30) status.innerText = "Adding extra beauty... ✨";
            if(width === 60) status.innerText = "Increasing loyalty levels... ❤️";
            if(width === 90) status.innerText = "Finalizing birthday vibes... 🎂";
        }
    }, 40);

    // --- STEP 2: KNIFE MOVEMENT & CUTTING ---
    const container = document.getElementById('cakeContainer');
    const knife = document.getElementById('knife');
    
    container.addEventListener('mousemove', (e) => {
        knife.style.display = 'block';
        knife.style.left = e.offsetX + 'px';
        knife.style.top = e.offsetY + 'px';
    });

    container.addEventListener('mouseleave', () => {
        knife.style.display = 'none';
    });

    container.addEventListener('click', () => {
        document.getElementById('cakeImage').classList.add('cake-cut');
        knife.style.display = 'none';
        
        // Ensure you have the confetti library linked in your HTML
        if (typeof confetti === 'function') {
            confetti({ particleCount: 150 });
        }

        setTimeout(() => {
            document.getElementById('cake-cutting-zone').classList.add('hidden');
            document.getElementById('main-birthday-content').classList.remove('hidden');
            
            // Start the final vibes
            startTypewriter();
            document.getElementById('birthdaySong').play();
        }, 1000);
    });
};

// --- STEP 3: CUTOUT GENERATOR ---
function generateCutouts() {
    const cutouts = ['assets/squirrel.jpeg', 'assets/hamster1.jpeg', 'assets/hamster3.jpeg', 'assets/hamster2.jpeg'];
    const zone = document.getElementById('cake-cutting-zone');
    
    for (let i = 0; i < 12; i++) {
        const img = document.createElement('img');
        img.src = cutouts[Math.floor(Math.random() * cutouts.length)];
        img.className = 'birthday-cutout';
        
        // Random placement logic
        img.style.left = Math.random() * 85 + 'vw';
        img.style.top = Math.random() * 70 + 5 + 'vh';
        const size = Math.random() * 50 + 80; 
        img.style.width = size + 'px';
        img.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
        
        zone.appendChild(img);

        // Fade them in slightly after they are added to the page
        setTimeout(() => {
            img.classList.add('cutout-visible');
        }, 100 + (i * 50)); // Staggered fade-in for a cooler effect
    }
}

// --- STEP 4: TYPEWRITER LOGIC ---
function startTypewriter() {
    const text = `Happy 19th Birthday Asees!!💖💖💌 Meri kuchu puchu luv u smmm babee 💋🥺🫶🏻. I used to feel if i go wid beauty then ive to sacrifice wid loyalty and if i go wid loyalty that gurl wouldn't be that gud in terms of luks but then i found u 😭💖.

Ukw u r not wid me rn like in my room where am writing this 🦍 but still i can feel ur presence o gll vkhri tu naraz a aje merna (mnu mnona chyida pr glti teri huh pr chl isokieieie teriya sariya gltiya maaf sohniya oda pakhand krne pende 😭💖). 

If it were possible to check what's going on in someone's head u could check it anytime u would find urself mm naked 😭(joke sorry keep reading bbg🫶🏻) yea u would find ur self there yus all I think bout is u darling 🥺😭. 

I had no goals ,i was go wid flow type person then igot u in my lyf n u changed everything so quick 🫠, now all i want is u in my lyf not virtually irl 💘. U changed me alot even i would say u shaped me bubu u gave me real reason to live. 

Ain't living cuz i wanna enjoy life or i wanna get those fancy materialistic stuff🙃, me is living to see u happy 🩷, to make u happy, to luv u to🥺. 

Happy birthday asees 👉🏻👈🏻💘😭 luv u smm sonu ik me is dumb , me is selfish, me is rude, me is emotionally unavailable somehow 🙁 but me is loyal n me luvs u alottttttt, me gets insecure 😔.

All i wanna say in the end is....
Idk bout myself but u r a gud person asees n I don't wanna leave u or lose u ❤️‍🩹

Happy birthday Asees 💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖`;

    let i = 0;
    const target = document.getElementById("typewriter-text");
    target.innerHTML = ""; // Clear any existing text
    function type() {
        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    type();
}