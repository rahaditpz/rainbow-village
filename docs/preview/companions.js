// Each outline represents a future guardian in chapter order.
const figures=[
 ['Blaze','<path d="M7 4 21 12Q26 10 31 12L45 4 42 23Q46 36 26 45 6 37 10 23Z"/><path fill="#fff1bc" d="M12 26Q23 26 26 33 32 26 40 26Q38 37 26 41 14 36 12 26"/><circle cx="19" cy="24" r="2.4" fill="#402542"/><circle cx="33" cy="24" r="2.4" fill="#402542"/>'],
 ['Gusty','<path d="M25 36C46 25 27 24 26 13C25 -1 51 0 48 16Q46 23 40 19C59 45 34 49 21 43Z M11 10L17 16 24 9 24 19Q32 28 23 31L29 43 8 43Q6 36 14 31Q2 30 3 24L10 19Z"/>'],
 ['Spark','<path d="M15 19Q14 9 24 10L21 3 30 8 36 4 34 12Q42 16 39 24L48 29 38 31Q36 42 25 43L20 49 21 42Q11 38 11 34L3 35 8 28 1 17Q10 18 18 25Z"/>'],
 ['Thorn','<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3.7" d="M21 24Q10 12 15 3M16 15 6 11 5 6M31 24Q42 12 37 3M36 15 46 11 47 6"/><path d="M15 31Q3 31 2 20 11 18 18 23Q26 18 34 23 42 18 50 20 49 31 37 31L32 44Q26 50 20 44Z"/>'],
 ['Aqua','<path d="M6 39Q17 39 19 29 10 26 12 17 7 7 17 9 23 5 32 9 41 5 39 15L45 20Q47 24 34 28L38 32Q45 26 47 33L41 39Q44 46 35 43 27 48 14 43 4 47 1 41Z"/>'],
 ['Eclipse','<path d="M9 5L20 13 28 13 37 5 36 21Q39 28 30 32L33 42 12 42 16 32Q6 29 8 20Z M25 42Q43 47 41 31C35 12 55 10 49 21Q44 24 47 31 52 49 26 46Z"/>'],
 ['Tempest','<path d="M16 35Q1 35 2 43L6 27 1 18 15 24 20 30 19 22 12 5 23 13 26 3 29 13 40 5 33 22 32 30 37 24 51 18 46 27 50 43Q47 35 36 35L32 44 20 44Z"/>']
]
export function collection(open=false,chosen=0){
 return figures.map(([name,path],i)=>`<button class="${i===chosen?'selected':''}" type="button" aria-label="${name}${i>Number(open)?' terkunci':''}" title="${name}" data-pet="${i}"><svg viewBox="0 0 52 52" fill="currentColor">${path}</svg>${i>Number(open)?'<small>🔒</small>':''}</button>`).join('')
}
