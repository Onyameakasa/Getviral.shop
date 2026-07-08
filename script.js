const platforms = [
    { name: "Facebook", icon: "facebook.svg" },
    { name: "TikTok", icon: "tiktok.svg" },
    { name: "Instagram", icon: "instagram.svg" },
    { name: "YouTube", icon: "youtube.svg" },
    { name: "Twitter (X)", icon: "twitter.svg" },
    { name: "Telegram", icon: "telegram.svg" },
    { name: "Spotify", icon: "spotify.svg" },
    { name: "Audiomack", icon: "audiomack.svg" },
    { name: "SoundCloud", icon: "soundcloud.svg" },
    { name: "Apple Music", icon: "apple-music.svg" },
    { name: "Boomplay", icon: "boomplay.svg" },
    { name: "Deezer", icon: "deezer.svg" },
    { name: "Tidal", icon: "tidal.svg" },
    { name: "WhatsApp", icon: "whatsapp.svg" },
    { name: "LinkedIn", icon: "linkedin.svg" },
    { name: "Threads", icon: "threads.svg" },
    { name: "Kwai", icon: "kwai.svg" },
    { name: "Shopee", icon: "shopee.svg" },
    { name: "Website Traffic", icon: "website.svg" },
    { name: "SEO & Backlinks", icon: "seo.svg" },
    { name: "Mobile App Installs", icon: "mobile-app.svg" },
    { name: "Discord", icon: "discord.svg" },
    { name: "Reddit", icon: "reddit.svg" },
    { name: "Snapchat", icon: "snapchat.svg" }
];

document.addEventListener('DOMContentLoaded', () => {
    const servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
        platforms.forEach(platform => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.innerHTML = `
                <img src="${platform.icon}" alt="${platform.name}">
                <p>${platform.name}</p>
            `;
            card.onclick = () => {
                window.location.href = `service-detail.html?platform=${encodeURIComponent(platform.name)}`;
            };
            servicesGrid.appendChild(card);
        });
    }
});
