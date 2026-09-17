let playing = "";
let video = document.getElementsByTagName('video')[1];
let sources = video.getElementsByTagName('source');
let loader = document.getElementById('loader');
let btPlay = document.getElementById('bt_play');

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.0/firebase-app.js"; //from "firebase/app";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.3.0/firebase-auth.js"; //from 'firebase/auth';
import { getStorage, ref, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.3.0/firebase-storage.js"; //from 'firebase/storage';
import { getFirestore, collection, getDoc, getDocs } from "https://www.gstatic.com/firebasejs/11.3.0/firebase-firestore.js"; //from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// import { initializeApp }  from "firebase/app"; //from "https://www.gstatic.com/firebasejs/11.3.0/firebase-app.js";
// import { getAuth } from 'firebase/auth'; //from "https://www.gstatic.com/firebasejs/11.3.0/firebase-auth.js"; 
// import { getStorage } from 'firebase/storage'; //from "https://www.gstatic.com/firebasejs/11.3.0/firebase-storage.js";
// import { getFirestore } from 'firebase/firestore'; //from "https://www.gstatic.com/firebasejs/11.3.0/firebase-firestore.js";

// import firebase from "firebase/compat/app";
// // Required for side-effects
// import "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDkUDGgSC-w-xe3PwwjiOXV2XedYpdVX6E",
    authDomain: "tremenz.firebaseapp.com",
    projectId: "tremenz",
    storageBucket: "tremenz.appspot.com",
    messagingSenderId: "32234575730",
    appId: "1:32234575730:web:cf0d2cf2abdced1352afeb",
    measurementId: "G-BFQKKSZ5G6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const auth = getAuth(app);
// const storage = getStorage(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

async function image(view, root, path) {
    await getDownloadURL(ref(storage, root + "/" + path)).then(function (url) {
        view.src = url;
    });
}

async function article(collection, section, root) {
    let drawables = "drawables";
    let documents = await getDocs(collection)
    documents.forEach((doc) => {
        const article = document.createElement("article");
        const header = document.createElement("header");
        const thumbnail = document.createElement("img");
        thumbnail.setAttribute("class", "small");
        const data = doc.data();
        image(thumbnail, root, "ps_" + data.name + ".jpg");
        thumbnail.alt = data.name + " poster";
        header.appendChild(thumbnail);
        const id = doc.id;
        const host = data.host
        const name = data.name;
        const type = data.type;
        const year = data.year.toString();
        const prepare = document.createElement("img");
        prepare.setAttribute("class", "icon control");
        image(prepare, drawables, "ic_airplay.svg");
        prepare.alt = "Prepare icon";
        // console.log("host: " + host);
        prepare.onclick = () => onPlayDropboxVideo(root, id, name, type, year, false, host);
        header.appendChild(prepare);
        const play = document.createElement("img");
        play.setAttribute("class", "icon control");
        image(play, drawables, "ic_play.svg");
        play.alt = "Play icon";
        play.onclick = () => onPlayDropboxVideo(root, id, name, type, year, true, host);
        header.appendChild(play);
        const aside = document.createElement("aside");
        aside.setAttribute("class", "hashtags");
        const span = document.createElement("span");
        tags(span, root, id, year);
        aside.appendChild(span);
        header.appendChild(aside);
        const h3 = document.createElement("h3");
        h3.textContent = name.charAt(0).toUpperCase() + name.slice(1);
        header.appendChild(h3);
        article.appendChild(header);

        const input = document.createElement("input");
        input.setAttribute("class", "expand");
        input.type = "checkbox";
        input.id = name;
        input.checked = true;
        article.appendChild(input)

        const links = document.createElement("aside");
        links.setAttribute("class", "links");
        const a = document.createElement("a");
        const page = doc.data().page
        const sono = doc.data().sono
        if (page != null)
            a.href = "https://www.mixcloud.com/tremenz/" + doc.data().page + "/";
        else if (sono != null)
            a.href = sono
        a.target = "_blank";
        const mixcloud = document.createElement("img");
        mixcloud.setAttribute("class", "icon");
        image(mixcloud, drawables, "ic_mixcloud.svg");
        mixcloud.alt = "Mixcloud icon";
        a.appendChild(mixcloud);
        links.appendChild(a);
        const label = document.createElement("label");
        label.setAttribute("class", "expand");
        label.htmlFor = name;
        links.appendChild(label);
        const listing = document.createElement("img");
        listing.setAttribute("class", "icon");
        image(listing, drawables, "ic_tracklist.svg");
        listing.alt = "Tracklist icon";
        label.appendChild(listing);
        article.appendChild(links);

        const pre = document.createElement("pre");
        pre.setAttribute("class", "tracklist");
        playlist(pre, root,  id)
        article.appendChild(pre);
        section.appendChild(article);
    })
}

async function onPlayDropboxVideo(root, id, name, type, year, autoplay, src) {
    playing = name;
    video.autoplay = autoplay;
    if (autoplay)
        btPlay.style.visibility = 'hidden';
    else
        btPlay.style.visibility = 'visible';

    await getDownloadURL(ref(storage, root + "/" + "ps_" + name + ".jpg")).then(function (url) {
        video.poster = url;
    });

    if (src != null) {
        sources[0].src = src + "&raw=1";
        sources[0].setAttribute('codecs', 'hvc1');
    } else {
        sources[0].src = "https://www.dropbox.com/s/" + id + "/" + year + "_" + name + "." + type + "?&raw=1";
        sources[0].removeAttribute('codecs');
    }
    
    console.log("Source: " + sources[0].src);
    video.load();
    loader.style.visibility = 'visible';
    video.type
    video.addEventListener('canplay', videoReady, false);
}

async function playlist(view, root, id) {
    let playlist = "";
    (await getDocs(collection(firestore, root, id, "list"))).forEach((track) => {
        let title = "";
        title += track.id + ". ";
        title += track.data().artist;
        let featuring = track.data().featuring;
        if (featuring != null)
            title += " ft " + featuring;
        title += " - " + track.data().title;
        let mix = track.data().mix;
        let edition = track.data().edition;
        if (mix != null || edition != null)
            title += " (";
        if (mix != null)
            title += mix;
        if (mix != null && edition != null)
            title += " ";
        if (edition != null)
            title += edition;
        if (mix != null || edition != null)
            title += ")";
        let cut = track.data().cut;
        if (cut != null && (title.length + cut.length) < 70)
            title += " (" + cut + " Video)";
        playlist += title + "\n";
        view.textContent = playlist;
    });
}

function start() {
    let _ = video.play()
    btPlay.style.visibility = 'hidden';
}

async function tags(view, root, id, year) {
    let hashtags = "";
    (await getDocs(collection(firestore, root, id, "tags"))).forEach((doc) => {
        const data = doc.data();
        Object.keys(data).forEach((name) => {
            if (hashtags.length > 0)
                hashtags += " ";
            hashtags += "#" + name;
        });
    })
    if (hashtags.length > 0)
        hashtags += " ";
    hashtags += "#" + year.toString();
    view.textContent += hashtags;
}

function videoReady() {
    loader.style.visibility = 'hidden';
}

const apero = "apero";
const bistro = "bistro";
const club = "club";

document.addEventListener('DOMContentLoaded', function() {
    try {
        signInAnonymously(getAuth()).then(() => {
                console.log("Should load json after signInAnonymously");
                const dbApero = collection(firestore, apero);
                const sectionApero = document.getElementById('page2content1');
                article(dbApero, sectionApero, apero);
                const dbBistro = collection(firestore, bistro);
                const sectionBistro = document.getElementById('page2content2');
                article(dbBistro, sectionBistro, bistro);
                const dbClub = collection(firestore, club);
                const sectionClub = document.getElementById('page2content3');
                article(dbClub, sectionClub, club);
                console.log("Should load json after article");
            }).catch((error) => {
                // var errorCode = error.code;
                // var errorMessage = error.message;
                // ...
                console.log("Error getting documents: " + error.message);
            });

    } catch (e) {
        console.error(e);
    }
});