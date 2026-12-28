// PLATZHALTER, bis die Bilder des Bilder-Chats kommen
import { part, el } from './pen.js';
const b = (c, x, y, w, h, f) => part(c, `M${x} ${y}h${w}v${h}h${-w}Z`, { f, l:'#2f1c1a', w:3 });
export const drawLoft = c => { c.fillStyle = '#2a2230'; c.fillRect(0, 0, 2200, 720); c.fillStyle = '#4a3530'; c.fillRect(0, 545, 2200, 175); };
export const drawStall = c => b(c, -190, -300, 380, 230, '#6a3a34'), drawStallFront = c => b(c, -200, -86, 400, 90, '#c08a55'), drawJunk = c => b(c, -90, -120, 180, 120, '#5a5560'), drawBench = c => b(c, -75, -52, 150, 20, '#a9764d'), drawSewer = c => b(c, -80, -170, 160, 170, '#7b8494'), drawQuilt = c => b(c, -130, -330, 260, 210, '#c1929f'), drawBed = c => b(c, -140, -110, 280, 110, '#64799f');
export const drawFront = () => {}, drawLight = () => {}, pillowFlat = c => part(c, el(0, 0, 32, 9), { f:'#ecd9b8', l:'#5b4a44', w:2.4 });
