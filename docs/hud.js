const icons={
palette:'M12 3A9 9 0 1 0 12 21Q15 21 14 18Q13 15 16 15H18C24 15 21 3 12 3ZM7 11v.1M10 7v.1M15 7v.1M18 11v.1',
map:'M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2zM9 3v16M15 5v16',
book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
music:'M9 17V5l11-2v12M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M20 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
run:'M13 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 10l4-3 5 2-3 6-3 4H2m8-4 5 2 2 5M13 9l3 4 5-1',
car:'M3 18v-6l3-7h12l3 7v6zM3 12h18M6 15h2m8 0h2M5 18v2m14-2v2',
fly:'M12 20Q1 18 2 4q10 1 10 16Q23 18 22 4q-10 1-10 16M7 11l5 9 5-9',
jump:'M12 20V4m-7 7 7-7 7 7M3 19v2h4m10 0h4v-2',
camera:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'}
export function button(id,label){let el=document.getElementById(id);el.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[el.dataset.icon]+'"/></svg>'+label}
document.querySelectorAll('[data-icon]').forEach(e=>button(e.id,e.textContent))
