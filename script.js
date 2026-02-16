// script.js
function playIntroSound() {
    const netflixSound = document.getElementById("netflixSound");
    netflixSound.currentTime = 0; // Reset to start
    netflixSound.play().catch(e => console.log("Audio play blocked by browser."));
}

function startApp() {
    const profileScreen = document.getElementById('profile-screen');
    const netflixSound = document.getElementById("netflixSound");
    
    // Hide profile screen with a fade
    profileScreen.style.transition = "opacity 0.8s ease";
    profileScreen.style.opacity = "0";
    
    setTimeout(() => {
        profileScreen.style.display = "none";
    }, 800);
}

const episodesData = {
    episode1: {
        img: "assets/ep1.jpg",
        title: "Season 1: How We Met",
        text: `I still remember that day when u entered tution class for first time heheh. tbh i didn’t even notice you at first, haan yrr mai eda da e a. Saare kehnde oh vekh kinni sohni kudi 🔥🔥 (hn pta ah ram katha badi vri dsi tnu 😭 pr mai fir dsu 🙏🏻🖕🏻) as a sakht as a sigmoid 😤 mnu ghainta frk ni pya eh kon agi mai t dekhya vi nhi 😭🙆🏻‍♂️. 
Pr fir uk nazar peh e jndi 👉🏻👈🏻 😭. T haan yr mnu tnu vkh k e mm yes i felt something I got crush on u 😋 😭 (hann yr thodi sheti krda agle episode t vi jana pncho time haini😭 kini bkwas krda mai) . Yrr tnu dekhya tu kini cutteeee 💗😩😭, kinni pyaari 😭😭🙆🏻‍♂️, teri paati awaaz 😭💝(unique a), tu kinni sexyyyy 😩😭(i luv ur boobies and ass yus 🥺, kina thrki a terli tnu ni pta). Anyways let's come to the topic how i met u . But mnu lgda tnu t pta vi ni lga hona mai exist vi krda k nhi 😭🙁, so I won't consider it as 'how we met' it's more like 'How i met my kuchu puchu puu meri soni meri moni awhwhwhhwh sex krdu' 😭💋💋💋💖💖. 

Haan t kaafi time figure out krn toh baad mnu confirm hogya ki i fell for u 😭 mm . Btw badi time baad ah wali feeling ayi si 🥺😭💖💖 mnu ght vdh e kudia psnd aundiya ryiya pehla . Koi vekhn ch thik hundi pr vibe tatti 🤮 vice versa prrr tuuuu tuuuu 
Tuuu soni+interesting+kuchu puchu+meri bachi muahhh sabb match hogya 😭😭💖💖 pehle din e . I could sense it ede n banju meri 😭😭💖💖

Chl bhot hogya that's it for episode 1😤(pta ni ki bhorti kina free flow a)`
    },
    episode2: {
        img: "assets/ep2.jpg",
        title: "Urge To Talk",
        text: `Welcome shishimanu 😭💖

Tnu pta tnu pta aho yr meko koi tution wali photo haini sadi tah krk ah sticker laune pen dye 💔 (bandri ne merna koi foto ni khichayi 🥺) .

Fir bhtk gya hn t mai kithe hi yess tnu ptaa 
I always wanted to talk to you 😭😭💖. Tudo tution t auna mai tnu dekhna tu pencho vehndi nhi hi t 💔 (hn tu kyu e vekhengi 🙁🤒) . Fir bs tnu jndi nu dekhna duje room ch (room kada store hi ovi gutter wala ) . Mnu aje vi yaad mai puri try krda hi apne aap nu control krn di ki tnu na e vekha , pr nzr peh e jndi hi. 

I always wanted to talk but tha vishall 😡🤬😡🤬🥵🤬😖 sala kehnda meri naldi a 🥺😭😭💔. Yrr tu odo navi navi tution t pyi si , nikhil dsda si eh set a apa kya hougi hna t kehnda ede nalde  ne vi tution t peh jana. Fir ek sin vishal aya nava nava 😭. Hmm apa kya eh kon nikhil kehnda vishal asees da nalda 😭😭💔🙆🏻‍♂️🙆🏻‍♂️ o tadi bhen nu🔥🔥. 

Fir vishal sanu dsda hunda hi mai t asees gln marde chat ch gossiping vgera vgera😏🙄. Hn ofc tuhi dove sadi nzr ch nalda naldi hi t gln t meniya e hi 😭. Eh sala prr jada e saadi jnda hi apa dove jogging krde swere swere 😭😭 dundh ch 😭😭💔💔 . Utto tuvi ede vaala n khed di rehni hi 😭 mai t mnlya chl pai hon ge mai ki Lena chapter close the end hun ni kuj ho skda 👍🏻. Mai t sari tution vehm ch e rya tuhi nalda naldi 🤌🏻😭. Huh tu dss ni hi skdi 🐡


Huhhhhhhhh bs ah episode ch ena hi huhhhhhhh

Haw sala ape likh k huh huh kri jnda 😭😭🙆🏻‍♂️
Chl episode bnd netflix sound effects launga 😭 kini feeling lenda chl bye padh kha 😼
`
    },
    episode3: {
        img: "assets/download.jpeg",
        title: "Almost Over",
        text: `So, hm hun it had been 3 months (tu 3 mahine purani hogi😭🖕🏻)  yr hun t vehe mnu koi umeed vi ni si ki tu merna jholmol krengi 🥲😔. Kyuki tu meri nzra ch set hi , tu tution t vi ght auni kyuki tu bimaar hi, uto tu hatn vi wali hi, utto mai tnu insta t add vi ni hi kita 😡 ( akad meri 🥺) . So basically mai t bss apne app nu smjhon e dya hi ki hun t kuj ho ni skda 4 dina da mela vekho t agge vdho , nale mera koi relationship da plan vi ni hi was not interested but terna aa skda hi pr terna vi koi umeed nhi bchi 😭🥴🫢🫣
Thale kuj kabeer dass diya panktiya kyuki episode lamba khichna 😭🙆🏻‍♂️ (kina random a🖕🏻) 

"बुरा जो देखन मैं चला, बुरा न मिलिया कोय,
जो दिल खोजा आपना, मुझसे बुरा न कोय।"
अर्थ: जब मैंने खुद को टटोला, तो मुझे अपने अंदर ही सारी बुराइयाँ मिलीं। (अर्थात, दूसरों में दोष खोजने से पहले खुद को सुधारना चाहिए)।

T hn mnu eh pichle episode ch likhna chyida hi pr mai ethe likhn lga hun cheta aya ajj vehe 12-1-2026 a . 
Tu bdi different sinyr sarya toh tu na pendu a, na sehrn a matlb mix veg that i want 😭💋 mtlb perfect a 


Hun tu tution t auna banda krta 💋🥲. Mnu pehla lga oda ni aundi honi pr thode din wait krn toh baad pta lga asees htgyi haha. Bda bewas feel hoya pr mai ena attached nhi shi bs crush hi tah ena feel ni hoya. Pr kitte n kitte eh vi si ki kine chir baad butterflies feel hoyiya hun sayd hon ya na hon 🙂‍↔️. Pr pta e hi nhi tu kithe e krni merna tu eni ghaint mai kina ajeeb cringe . 


Mnu t egi lga hun kuj nhi ho skda ehi end hi evi chapter close hogya pr mnu ki pta hi apa di destiny ch ki likhya 😶

Hmm hn season 1 mukda ethe mai bhota lamba nhi hi khichna jo siga main main oh ehi hi baki j Kalli kalli gll likhn lg gya fir t sargya 😭💋💋`
    },

  


   s2e1: {
        img: "assets/s2e1.jpeg",
        title: "Season 2, Ep 1: Realizing It’s You",
        text: `You might be thinking after reading last season that our luv story(one sided huh 🐡) has been ended. But there is a twist 😈 

After completing 12th (she has completed 11th parallely) i was doing nothing literally nothing. There were some of my friends who were invesred so much in girls 🤠. I had been spending my whole time wid em cuz i was free . I was a guy who barely chat online with gurls 🙂‍↔️but fir sangtu da asr t hunda 😭 mnu lga mai kyu piche rva, maivi request bhjn lg gya even though maza mnu kaddu kuj ni aya😭😭 mnu lga haww ena nu kida maza aun dya ede ch ki maza fir mai fir ruk gya
But then 🤭
Mai tnu t request bheji e si tu accept vi kitti si 😋. Pr huh follow back ni kita si 🥺🥺🥺💦. Hn yr age tnu vi pta e a pr tu kitte vndriye bhul n jave isli fir likhu ga 😈. Ahah ahah(clearing throat) me saw ur cmnt on a meme - gas hui hogi 💀 (😭👄👊🏻🫶🏻) mai mai mauka sambya reply krta -💀 (hn mnu ni pta hi ki reply krna chyida) , t tu reply vekh k usse vehle follow back krlya 😱🤗(jida da wait krn dyi hove 🤭) 
Then we talked lil bit - ki chlda ki krda vgera 😭.
Gln normal e kittiya but idk how pr this time I was so invested 😭😭💖. Mnu normal gll krk vi bhot maza aya bhot bhot 😭. 
Idk how to explain tha shi but mmm kaafi kaafi jada vdia feel hunda si mai bss tera reply dheek da rehnda si 😭 . Vekh mai use vehle lina si reply aya pr reply back 1-2 mint baad 😛(tuvi eda e krdi hi)

Chlo chlo bhot hogya ep 1 ede khtm`
    },

   s2e2: {
        img: "assets/s2e2.jpg", // Thumbnail for the row
        video: "assets/firstVC.mp4", // The video to play
        title: "Season 2, Ep 2: First Voice note 🎥",
        text: `
😭😭👆🏻👆🏻👆🏻 A vn sunya ee kina ghaint a n meri crush ne bhejya hi 😛😋. Mai pncho gll krn dya raat mm pta ni sayad 10-11 vje hone ek vn aya mai play kita n it was a cute lil kid 😭 mai kya haw kida bcha fddlya e ni ? Maame di kudi ko kron dyi kyuki vajj teri t lgn ni dyi oh t patti jyi a 😠. Fir tu ahh wala vn bhejya hi "Gurua mai e a hor kinne hona yaar, adhi raati kon meko baitha jehda tnu vn bheju ga " 🥺🥺💖👆🏻👉🏻👈🏻🥺 kini pyaari a nnn 💦😭. 

Ede toh baad fir eh vn bhejn lgg gyi pta kyuki type krn lge enu maut pendi hi 😋 huh pta ni kitho adhat payi 🐡(aho yr mai e kusa hi). 

Hun mnu ena k jada mazza ann lgg gya mmmm can't explain chatting wid her became addiction to me 😭😭.`
    },

   s2e3: {
        img: "assets/s2e3.jpg", // Thumbnail for the row
        video: "assets/s2e3.mp4", // The video to play
        title: "Season 2, Ep 3: Asees da Akhada",
        text: `
Cheta tu ekdum a gana bhejta hi raat 8 k vje hone a 😭😭 meri bund paad gyi mai kya enu ki hogya pr mnu vdia lga hi 😭

Hun sanu dova nu gll krn da maza t aunda si prr n we can't just admit it 😭(show thodi krna hi) . Pncho mnu yaad a mera ena jee krna ede n gll krn da oho pr msi thoda egoistic, self centred hon krk push ni krna chona hi 😭 so did she huh. Eda mnu pta ni jee krda hi k nhi huh ede ko t bthere options hi 😔🥀 pr eh mnu choose krdi hi 😏 thoda thoda bakiya nu ( aho onu ki hi pta hi  oho topic toh bhtk gya 😭) 

Hun situation eh hi ki gll dove krn chonde hi we both wanted to talk without getting humble 😭😭(saap bhi mrr jye sur lathi bhi n tutte🤗). We got a way 😈 apa ne jdo gll krni hundi odo apa reels bhejn lgg jane 😭😭. Reel bheji 2-3 min baad reaction aa jana fir gln start fir reel fir gln start, sadiya gln had nothing to wid those reels bss bahana 😭😭.

Chlo sees next episode time di shortage krk ena k hi likhya jaan dya didi vi ayi a n 🥺`
    },
    
   s2e4: {
        img: "assets/s2e4.jpg", // Thumbnail for the row
        video: "assets/s2e4.mp4", // The video to play
        title: "Season 2, Ep 4: Asees first hoyiaanhh",
        text: `
Whassup mm e5 ki likhaa mm yuss tera bimar honaa 🥀👄

Chl yr ek tera vn pya oh chla dina pncho content di kammi hogi 🥀🥀

Ek t n eh vicho vicho gayab vi hundi ryi alien jyib😭🥀. Mai ede n 4 din lgataar gl ki kitti 3 din msg e nhi aya 😭 mai kya gyi chlo ki kr skde destiny, reels bheja rxn na ave , direct mai phn kr ni skda, phn shdo msg vi direct ni kr skda aje t meri kuj lgdi vi ni si 😭 let her go krta 🫶🏻. Fir 3 din baad ayi "oye mai bimar hogi si" 😭😭 oho kini panda a ek t paudiya toh bda digdi hi utto bimaar ho jndi hi utto golu molu hi pure 🐼 panda hi 🐼 eda naam e panda rkhta 😭😭. 

Apa literally 2-3 vje tkk gln marde hune hi. Mai jehda 12 vje so jnda rya eh kudi krk mai sona ni rya 😭😭 


Yrr eh ep 5 ni 4 hona chyida hna oh t bach hona chyida haww chl change kruu 😭😭 chl ok bye ena hi mummy vaja mrn dyi . Tbh tu aje vi call t a tu sutti a mai eh ep likhn dya 😭😭`
    },

   s2e5: {
        img: "assets/s2e5.jpg", // Thumbnail for the row
        video: "assets/s2e5.mp4", // The video to play
        title: "Season 2, Ep 5: Best she can say cute",
        text: `
Hun saadi roz gll hon lgg gyi t eh cheez nu bhota time vi ni lgya 1 month de andr andr apa eh phase t ponch gye 😭😭.

Mai ghro baar jana tavi chatting ghre tavi chatting chatting chat chatting chat chatting 😭. One mnu apni family bare dsya , bhot jada ni dsya pr mnu ena lga pnchobeh t ameer e bde 😭😭 mai kya lelo g bss gyi gl 👄. Aho yr mnu lga eh t vde ghr di mai t normie jya a hn thik mnu pehla e lgda hi tavi bhota kita ni ki set e krni😭 had no plan . Mnu t eh hogya enu t mai psnd auna ni. Mnu lga eh sarya n friendly honi kyuki gln t eh krdi rehndi ede lyi normal a, mnu e jada special feel hon dya i should control 🥀. Mai fir backchodi krni hi prefer kitti kyuki mai kya family standard t match hon toh rya nale vi eh kithe mai kithe, mera t daddy vi eda da mnu ni krni chyida date kehe nu aje, 36 cheeza dimag ch agiya fir mera kdi puchn di himmat e ni pyi , mai chona vi hi eh mnu psnd kre pr nhi vi chona hi 😭🙆🏻‍♂️ . 

Fir mai kya chl kehda set hon lgi naa e mai puchna kdi , ene t kdi vi ni hona chlo online friend e syi. Nale vi ene 12vi toh baad ki pta kithe chl jana, mnu t ethe rehna pena aje as a ghr ka eklota mard sala majboor 👄
Nale yr mnu lga she deserves better mai t kuj vi ni a
Pr parallely enu mngi vi jana hi 😭 t sayad mngda jada e sche dillo hi as compare to na mngn de 😭🙆🏻‍♂️`
   },
    birthday: {
        img: "assets/birthday.jpg",
        title: "Happy Birthday My Love 🎂❤️",
        text: `Happy Birthday to the most amazing girl! 💖 
        
        This website is just a small piece of my love for you. I may not be there physically right now, but my heart is always holding yours. You are my #1 trending movie every single day. I love you! 💋`
    }
};

function scrollToSeasons() {
    playIntroSound();
    const netflixSound = document.getElementById("netflixSound");
    const bgMusic = document.getElementById("bgMusic");

    // Play Netflix intro sound
    netflixSound.play();

    // Smooth scroll to content
    document.getElementById("seasons").scrollIntoView({ behavior: "smooth" });

    // Fade in background music after 3 seconds
    setTimeout(() => {
        bgMusic.volume = 0.3;
        bgMusic.play();
    }, 3000);
}

// script.js

// ... keep your episodesData as it is ...

function scrollToSeasons() {
    const netflixSound = document.getElementById("netflixSound");

    // Only play the "Ta-dum" intro sound here
    netflixSound.currentTime = 0;
    netflixSound.play().catch(e => console.log("Interaction needed for audio"));

    document.getElementById("seasons").scrollIntoView({ behavior: "smooth" });
}

function openEpisodeById(id) {
   
    const ep = episodesData[id];
    const modal = document.getElementById("modal");
    const imgTag = document.getElementById("modalImg");
    const videoTag = document.getElementById("modalVideo");
    const bgMusic = document.getElementById("bgMusic");
     
    if (id === 'birthday') {
        triggerCelebration();
        return; // Stop here so it doesn't open the normal modal
    }

    // 1. Handle Visuals
    imgTag.style.display = "none";
    videoTag.style.display = "none";
    videoTag.pause();

    if (ep.video) {
        videoTag.src = ep.video;
        videoTag.style.display = "block";
        // If it's a video, we keep BG music paused to hear the video audio
        bgMusic.pause();
    } else {
        imgTag.src = ep.img;
        imgTag.style.display = "block";
        
        // 2. Play Song ONLY when the episode (photo type) opens
        bgMusic.currentTime = 0; // Optional: restart song from beginning each time
        bgMusic.volume = 0.4;
        bgMusic.play().catch(e => console.log("Music play blocked"));
    }

    document.getElementById("modalTitle").innerText = ep.title;
    document.getElementById("modalText").innerText = ep.text;
    
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}
function triggerCelebration() {
    // 1. Massive Confetti Blast
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 7,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff0000', '#ffffff', '#ff69b4']
        });
        confetti({
            particleCount: 7,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff0000', '#ffffff', '#ff69b4']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // 2. Show a "Loading Surprise" overlay (Optional but cool)
    const overlay = document.createElement('div');
    overlay.innerHTML = `<div style="color:white; font-size:30px; font-family:Arial;">
                            Redirecting to your Special Surprise... ❤️
                         </div>`;
    overlay.style = "position:fixed; inset:0; background:rgba(0,0,0,0.8); z-index:5000; display:flex; align-items:center; justify-content:center;";
    document.body.appendChild(overlay);

    // 3. Redirect after 3 seconds
    setTimeout(() => {
        window.location.href = "birthday.html"; // Change this to your actual special page URL
    }, 3500);}

function closeEpisode() {
    const bgMusic = document.getElementById("bgMusic");
    const videoTag = document.getElementById("modalVideo");

    document.getElementById("modal").style.display = "none";
    
    // 3. Stop everything when the modal is closed
    bgMusic.pause();
    videoTag.pause();
    
    document.body.style.overflow = "auto";
}

// Close if clicked outside
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        closeEpisode();
    }
}