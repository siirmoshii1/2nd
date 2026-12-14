'use strict';

// Album content
const photosPerChapter = 4;
const slideDurationMs = 6500;

const chapters = [
    {
        title: 'How it began',
        caption: 'The beginning',
        message: 'When we first started talking, I had no idea how much I would come to love the sound of your laugh. Now it’s one of my favorite sounds in the world.',
        verse: 'I thank my God upon every remembrance of you,',
        reference: 'Philippians 1:3'
    },
    {
        title: 'Across the table',
        caption: 'The ordinary days',
        message: 'I love sitting across from you with food between us and a story that takes forever to finish because we keep laughing. I’d happily take another two years of meals like that.',
        verse: 'A merry heart doeth good like a medicine: but a broken spirit drieth the bones.',
        reference: 'Proverbs 17:22'
    },
    {
        title: 'When I miss your meaning',
        caption: 'Learning to listen',
        message: 'Sometimes I’m already thinking of my answer while you’re still trying to tell me what hurt. I want to slow down and ask, “Did I understand you right?” Then give you time to answer.',
        verse: 'Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath:',
        reference: 'James 1:19'
    },
    {
        title: 'The days apart',
        caption: 'An honest page',
        message: 'The fights hurt. So did the times we broke up. I’m sorry for the hurt I caused. When we disagree again, I want you to hear kindness in my voice, even before we find the right words.',
        verse: 'A soft answer turneth away wrath: but grievous words stir up anger.',
        reference: 'Proverbs 15:1'
    },
    {
        title: 'A prayer for us',
        caption: 'Growing in grace',
        message: 'Lord Jesus, when daily worries leave me impatient, help me notice what she’s carrying too. Teach me to apologize, to forgive freely, and to make room in my day to pray with her.',
        verse: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ’s sake hath forgiven you.',
        reference: 'Ephesians 4:32'
    },
    {
        title: 'Two years, my love.',
        caption: 'Always, John Mark',
        message: 'Happy second anniversary, love ko. I thank God for you. I still want the seat beside you, the long conversation after dinner, and the little smile I get when I catch your eye. I love you.',
        verse: 'Let all your things be done with charity.',
        reference: '1 Corinthians 16:14'
    }
];

const totalPhotos = chapters.length * photosPerChapter;
const lastPhotoIndex = totalPhotos - 1;

const byId = (id) => document.getElementById(id);
const letter = document.querySelector('.letter');
const music = byId('backgroundMusic');
const soundButton = byId('sound');
const playButton = byId('play');
const gift = byId('gift');

let currentIndex = 0;
let slideshowPlaying = false;
let slideTimer;

// Background music
function updateSoundButton() {
    if (music.error) {
        soundButton.textContent = 'Music unavailable';
        soundButton.disabled = true;
        return;
    }

    soundButton.textContent = music.paused || music.muted
        ? 'Play music'
        : 'Mute music';
}

async function playMusic() {
    music.muted = false;

    try {
        await music.play();
    } catch {
        // A phone browser may require another tap to start playback.
    }

    updateSoundButton();
}

music.addEventListener('playing', updateSoundButton);
music.addEventListener('pause', updateSoundButton);
music.addEventListener('volumechange', updateSoundButton);
music.addEventListener('error', updateSoundButton);

soundButton.addEventListener('click', () => {
    if (music.paused || music.muted) {
        playMusic();
    } else {
        music.muted = true;
    }
});

// Slideshow
function scheduleNextPhoto() {
    clearTimeout(slideTimer);

    if (currentIndex === lastPhotoIndex) {
        slideshowPlaying = false;
    }

    playButton.textContent = slideshowPlaying ? 'Pause' : 'Play';

    if (slideshowPlaying) {
        slideTimer = setTimeout(() => {
            showPhoto(currentIndex + 1);
        }, slideDurationMs);
    }
}

function showPhoto(index) {
    currentIndex = index;

    const photoNumber = index + 1;
    const chapterIndex = Math.floor(index / photosPerChapter);
    const chapter = chapters[chapterIndex];

    byId('chapter').textContent = `CHAPTER ${chapterIndex + 1} OF ${chapters.length}`;
    byId('title').textContent = chapter.title;
    byId('caption').textContent = chapter.caption;
    byId('message').textContent = chapter.message;
    byId('count').textContent = `Photo ${photoNumber} of ${totalPhotos}`;

    const photo = byId('photo');
    photo.src = `photos/${photoNumber}.jpg`;
    photo.alt = `Album picture ${photoNumber} — ${chapter.caption}`;

    const citation = document.createElement('cite');
    citation.textContent = `${chapter.reference} · KJV`;

    const verse = byId('verse');
    verse.replaceChildren(`“${chapter.verse}”`, citation);
    verse.hidden = false;

    byId('back').disabled = index === 0;
    byId('next').textContent = index === lastPhotoIndex ? 'One last thing ♡' : 'Next';

    letter.classList.remove('fade');
    void letter.offsetWidth; // Restart the existing CSS animation.
    letter.classList.add('fade');

    scheduleNextPhoto();
}

// Album controls
byId('open').addEventListener('click', () => {
    byId('open').hidden = true;
    byId('controls').hidden = false;
    soundButton.hidden = false;

    playMusic();

    slideshowPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    showPhoto(0);
    playButton.focus();
});

byId('back').addEventListener('click', () => {
    showPhoto(Math.max(0, currentIndex - 1));
});

byId('next').addEventListener('click', () => {
    if (currentIndex === lastPhotoIndex) {
        gift.showModal();
    } else {
        showPhoto(currentIndex + 1);
    }
});

playButton.addEventListener('click', () => {
    slideshowPlaying = !slideshowPlaying;

    if (slideshowPlaying && currentIndex === lastPhotoIndex) {
        showPhoto(0);
    } else {
        scheduleNextPhoto();
    }
});

byId('again').addEventListener('click', () => {
    gift.close();
    showPhoto(0);
    playButton.focus();
});