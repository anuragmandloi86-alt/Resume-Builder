document.body.addEventListener('input', e => {
    let el = document.getElementById('preview-' + e.target.id);
    if(el) el.innerHTML = e.target.value.replace(/\n/g, '<br>').replace(/\|/g, ' <span style="opacity:0.5">|</span> ');
});

window.changeTemplate = c => document.getElementById('resume-container').className = `resume ${c}`;
window.openTab = t => document.querySelectorAll('.tab-content').forEach(x => x.style.display = (x.id === t ? 'block' : 'none'));

openTab('details-tab');