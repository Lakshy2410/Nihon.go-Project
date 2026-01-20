const destinations = [
    { id: 1, name: 'Tokyo', vibe: 'Metropolis', desc: 'Zwischen Cyberpunk-Wolkenkratzern und stillen Shinto-Schreinen.', visit: ['Senso-ji Tempel', 'Shibuya Scramble', 'TeamLab Planets'], do: ['Mario-Kart Tour', 'DisneySea'], img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2000' },
    { id: 2, name: 'Kyoto', vibe: 'Spirit', desc: 'Die Seele Japans. Hier begegnest du tausend Jahren Geschichte.', visit: ['Goldener Pavillon', 'Fushimi Inari'], do: ['Teezeremonie', 'Bambuswald'], img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000' },
    { id: 3, name: 'Osaka', vibe: 'Foodie', desc: 'Die Küche Japans. Voller Energie, Streetfood und Lachen.', visit: ['Dotonbori', 'Osaka Castle'], do: ['Universal Studios', 'Takoyaki Essen'], img: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?q=80&w=2000' },
    { id: 4, name: 'Hokkaido', vibe: 'Nature', desc: 'Wildnis, Vulkanseen und der beste Puderzuckerschnee der Welt.', visit: ['Sapporo Park', 'Otaru Kanal'], do: ['Heiße Onsen', 'Ski Fahren'], img: 'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=2000' },
    { id: 5, name: 'Hakone', vibe: 'Zen', desc: 'Der beste Blick auf den heiligen Fuji in heißen Quellen.', visit: ['Lake Ashi', 'Hakone Schrein'], do: ['Seilbahn fahren', 'Onsen-Bad'], img: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2000' },
    { id: 6, name: 'Hiroshima', vibe: 'Peace', desc: 'Ein Ort der Reflexion, des Friedens und der unglaublichen Resilienz.', visit: ['Peace Memorial', 'Itsukushima Gate'], do: ['Fähre fahren', 'Okonomiyaki Essen'], img: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2000' }
];

let index = 0;
let selected = [];
let days = 3;
let totalTripDays = 14;
let isAnimating = false;

function enterExperience() {
    const intro = document.getElementById('intro-overlay');
    intro.classList.add('intro-hidden', 'pointer-events-none');
    setTimeout(() => {
        intro.classList.add('hidden');
        const durationOverlay = document.getElementById('duration-overlay');
        durationOverlay.classList.remove('opacity-0', 'pointer-events-none');
    }, 600);
}

function updateTotalDays(v) {
    totalTripDays = parseInt(v);
    document.getElementById('total-days-label').innerText = v;
}

function startPlanning() {
    const durationOverlay = document.getElementById('duration-overlay');
    durationOverlay.classList.add('opacity-0', 'pointer-events-none');
    setTimeout(() => {
        durationOverlay.classList.add('hidden');
        const mainUi = document.getElementById('main-ui');
        mainUi.classList.replace('opacity-0', 'opacity-100');
        mainUi.classList.remove('pointer-events-none');
        document.getElementById('progress-container').classList.remove('opacity-0');
        updateCard();
        refresh();
    }, 500);
}

function updateCard(dir = 0) {
    if (dir !== 0 && isAnimating) return;
    if (dir !== 0) isAnimating = true;
    
    const card = document.getElementById('active-card');
    const data = destinations[index];
    
    if(dir !== 0) {
        card.classList.add(dir > 0 ? 'card-next' : 'card-prev');
    }

    setTimeout(() => {
        document.getElementById('city-img').src = data.img;
        document.getElementById('city-name').innerText = data.name;
        document.getElementById('city-vibe').innerText = data.vibe;
        document.getElementById('city-desc').innerText = `"${data.desc}"`;
        document.getElementById('city-visit').innerHTML = data.visit.map(v => `<li>• ${v}</li>`).join('');
        document.getElementById('city-do').innerHTML = data.do.map(d => `<li>• ${d}</li>`).join('');
        
        const item = selected.find(s => s.id === data.id);
        const btn = document.getElementById('add-btn');
        btn.innerText = item ? "Geplant ✓" : "Hinzufügen";
        btn.style.background = item ? "#2C5F78" : "#1A1A1A";
        
        days = item ? item.days : 3;
        document.getElementById('days-label').innerText = days;
        document.querySelector('input[type=range]').value = days;

        if (dir !== 0) {
            card.classList.remove('card-next', 'card-prev');
            void card.offsetWidth; 
            card.classList.add('card-active');
            
            const randomRot = (Math.random() * 2 - 1).toFixed(1); 
            card.style.transform = `rotate(${randomRot}deg)`;
            
            setTimeout(() => isAnimating = false, 800);
        }
    }, dir === 0 ? 0 : 400);
}

function navigate(step) {
    if (step === 1 && index === destinations.length - 1) {
        document.getElementById('outro-overlay').classList.remove('translate-y-full');
        return;
    }

    index = (index + step + destinations.length) % destinations.length;
    updateCard(step);
}

function updateDays(v) {
    days = parseInt(v);
    document.getElementById('days-label').innerText = v;
    const item = selected.find(s => s.id === destinations[index].id);
    if(item) { item.days = days; refresh(); }
}

function toggleSelection() {
    const data = destinations[index];
    const i = selected.findIndex(s => s.id === data.id);
    if(i === -1) selected.push({...data, days: days});
    else selected.splice(i, 1);
    updateCard();
    refresh();
}
function refresh() {
    const list = document.getElementById('itinerary-list');
    const badge = document.getElementById('badge');
    const footer = document.getElementById('drawer-footer');
    const currentDays = selected.reduce((s, i) => s + i.days, 0);

    badge.innerText = selected.length;
    badge.style.transform = selected.length ? 'scale(1)' : 'scale(0)';
    document.getElementById('footer-days').innerText = currentDays + " Tage";
    
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    if (progressBar) {
        const percentage = Math.min((currentDays / totalTripDays) * 100, 100);
        progressBar.style.width = `${percentage}%`;
        progressText.innerText = `${currentDays} / ${totalTripDays} TAGE`;

        if (currentDays > totalTripDays) {
            progressBar.classList.remove('bg-oceanBlue');
            progressBar.classList.add('bg-red-500');
        } else {
            progressBar.classList.remove('bg-red-500');
            progressBar.classList.add('bg-oceanBlue');
        }
    }

    if(!selected.length) {
        list.innerHTML = `<p class="text-center text-softSlate text-xs py-20 opacity-40 uppercase tracking-widest font-bold">Noch keine Ziele gewählt</p>`;
        footer.classList.add('hidden');
    } else {
        footer.classList.remove('hidden');
        list.innerHTML = selected.map(s => `
            <div class="flex gap-4 items-center p-4 bg-washiWhite rounded-[2rem] border border-black/5">
                <img src="${s.img}" class="w-16 h-16 rounded-2xl object-cover shadow-sm">
                <div class="flex-1">
                    <h4 class="font-serif font-bold">${s.name}</h4>
                    <p class="text-[9px] uppercase font-bold text-oceanBlue tracking-widest">${s.days} Tage Aufenthalt</p>
                </div>
            </div>
        `).join('');
    }
}

function showSummary() {
    document.getElementById('outro-overlay').classList.add('translate-y-full');
    document.getElementById('drawer').classList.remove('drawer-closed');
}

function restartExperience() {
    window.location.reload();
}

function toggleDrawer() { document.getElementById('drawer').classList.toggle('drawer-closed'); }

window.enterExperience = enterExperience;
window.updateTotalDays = updateTotalDays;
window.startPlanning = startPlanning;
window.updateCard = updateCard;
window.navigate = navigate;
window.updateDays = updateDays;
window.toggleSelection = toggleSelection;
window.refresh = refresh;
window.showSummary = showSummary;
window.restartExperience = restartExperience;
window.toggleDrawer = toggleDrawer;
