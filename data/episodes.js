// Shared episode data for episodes.html and articles.html.
// Add a new episode at the top of EPS: [number, 'Shop name', 'Mon YYYY'].
window.LOGINJP = (() => {
const EPS = [
  [37,'Tojuen','Oct 2026'],[36,'Fujiya Somekobo','Sep 2026'],[35,'Hyōsekibashi','Sep 2026'],[34,'Kosoan','Aug 2026'],[33,'Sadogashima','July 2026'],[32,'Sado Fish Market','July 2026'],
  [31,'Ōnogame','July 2026'],[30,'Sadogashima Rice Field','July 2026'],[29,'WATADEN','Jun 2026'],[28,'Ohnoya Sohonten','Jun 2026'],[27,'Mōri Tofuten','May 2026'],[26,'Denkiyu','Apr 2026'],[25,'Akita Nairiku Railway','Apr 2026'],
  [24,'Daishichi Shuzo','Mar 2026'],[23,'Daishichi Shuzo','Mar 2026'],[22,'Kamado','Mar 2026'],[21,'Hinoya','Feb 2026'],[20,'Tori Sei','Feb 2026'],[19,'Mitakaya Yakiimo','Jan 2026'],
  [18,'Tsukuba Circuit','Nov 2025'],[17,'Record Ongaku Tokoya Seki','Dec 2025'],[16,'Namidabashi Oshimaya','Dec 2025'],[15,'Nakamura Katsuji','Nov 2025'],[14,'Tambo','Oct 2025'],[13,'Negizen','Oct 2025'],
  [12,'Shuren Kyudo','Sep 2025'],[11,'R32 Skyline','Aug 2025'],[10,'Tea Ceremony Zaifu','Aug 2025'],[9,'Shinohara Fūrin Honpo','Jul 2025'],[8,'Isuzu Sports','Jun 2025'],[7,'Suyama Stationery Shop','Jun 2025'],
  [6,'Katoya','May 2025'],[5,'Katoya','May 2025'],[4,'Yamamoto Shoten','Apr 2025'],[3,'Coffee Lawn','Apr 2025'],[2,'Greenhouse Machida','Mar 2025'],[1,'Uoyou','Feb 2025']
];
// Genre per episode number. PLACEHOLDER assignments: replace with each episode's real genre.
const GENRE = {37:'house',36:'ambient',35:'techno',34:'hiphop',33:'house',32:'techno',31:'ambient',30:'ambient',29:'techno',28:'hiphop',27:'house',26:'techno',25:'ambient',
  24:'house',23:'techno',22:'hiphop',21:'house',20:'techno',19:'ambient',18:'techno',17:'hiphop',16:'house',15:'hiphop',14:'ambient',13:'house',
  12:'ambient',11:'techno',10:'ambient',9:'house',8:'techno',7:'hiphop',6:'house',5:'house',4:'hiphop',3:'ambient',2:'hiphop',1:'techno'};
// Episodes with a photo (cut-out image) in images/
const PHOTOS = {37:'images/ep37.webp',36:'images/ep36.webp',35:'images/ep35.webp',34:'images/ep34.webp',33:'images/ep33.webp',32:'images/ep32.webp',31:'images/ep31.webp',30:'images/ep30.webp',29:'images/ep29.webp',28:'images/ep28.webp',27:'images/ep27.webp',26:'images/ep26.webp',25:'images/ep25.webp',24:'images/ep24.webp',23:'images/ep23.webp',22:'images/ep22.webp',21:'images/ep21.webp',20:'images/ep20.webp',19:'images/ep19.webp',18:'images/ep18.webp',17:'images/ep17.webp',16:'images/ep16.webp',15:'images/ep15.webp',14:'images/ep14.webp',13:'images/ep13.webp',12:'images/ep12.webp',11:'images/ep11.webp',10:'images/ep10.webp',9:'images/ep09.webp',8:'images/ep08.webp',7:'images/ep07.webp',6:'images/ep06.webp',5:'images/ep05.webp',4:'images/ep04.webp',3:'images/ep03.webp',2:'images/ep02.webp',1:'images/ep01.webp'};
const GENRE_LABEL = {house:'House', hiphop:'Hip Hop', techno:'Techno', ambient:'Ambient'};
// YouTube video per episode number. Episodes not listed link to the channel.
const VIDEOS = {29:'https://youtu.be/HpnR50C65eI', 7:'https://youtu.be/pJ8EyNFg9Dk', 36:'https://youtu.be/QqUBoYmFyKI', 26:'https://youtu.be/sfKBeuqQ3Xw', 30:'https://youtu.be/o4B0y-_4XXU', 32:'https://youtu.be/oPS1WYj8QGQ', 33:'https://youtu.be/GLTk7xxVcS0', 31:'https://youtu.be/_XP0Wkcn8yY', 1:'https://youtu.be/2a00wfUegDs', 2:'https://youtu.be/F7tZVacIpVs', 3:'https://youtu.be/X0BnF3TYDtQ'};
// A looping clip played faintly behind the picture and the info box while the episode is open.
const CLIPS = {7:'video/ep07.mp4', 33:'video/ep33.mp4', 28:'video/ep28.mp4', 37:'video/ep37.mp4', 29:'video/ep29.mp4', 36:'video/ep36.mp4', 20:'video/ep20.mp4', 8:'video/ep08.mp4', 13:'video/ep13.mp4', 1:'video/ep01.mp4', 2:'video/ep02.mp4', 3:'video/ep03.mp4', 4:'video/ep04.mp4', 5:'video/ep05.mp4', 6:'video/ep06.mp4', 9:'video/ep09.mp4', 10:'video/ep10.mp4', 11:'video/ep11.mp4', 12:'video/ep12.mp4', 14:'video/ep14.mp4', 15:'video/ep15.mp4', 16:'video/ep16.mp4', 17:'video/ep17.mp4', 18:'video/ep18.mp4', 19:'video/ep19.mp4', 34:'video/ep34.mp4', 27:'video/ep27.mp4', 35:'video/ep35.mp4', 26:'video/ep26.mp4', 21:'video/ep21.mp4', 25:'video/ep25.mp4', 23:'video/ep23.mp4', 24:'video/ep24.mp4', 22:'video/ep22.mp4', 30:'video/ep30.mp4', 31:'video/ep31.mp4', 32:'video/ep32.mp4'};
// Japanese shop names, shown with the English one on an episode's screen. Add more as [number]: 'name'.
const JA = {7:'須山文具店'};
// DJ for each episode, shown on its screen. Add more as [number]: 'name'.
const DJS = {7:'Michika', 33:'FULLHOUSE', 28:'SHERELLE', 8:'DJ SHINTARO', 36:'BONOBO', 20:"BARRY CAN'T SWIM", 13:'MARZY', 1:'KANTA ANDO', 2:'Giuseppe', 3:'KIYOKO', 4:'Dr.Pay', 5:'Solaseed', 6:'Aruto', 9:'SHAKA', 10:'milcrème', 11:'SUNNY', 12:'ShioriyBradshaw', 14:'Takuya Nakamura', 15:'RAT', 16:'Miles Medina', 17:'LICK', 18:'nosaj thing', 19:'AKARI', 34:'Arlo Parks', 27:'Seiji Oda', 35:'Yukari BB', 26:'ZENDO', 21:'Ajuchan', 25:'starRo', 23:'LB3', 24:'Haruka', 22:'SUKIMA', 30:'SAMO_FULLHOUSE', 31:'YUVIE/kengotaki/issa_FULLHOUSE', 32:'r1ku/SAMO_FULLHOUSE', 37:'DJ SHOTA', 29:'vq'};
// a full photo set a little way behind an episode's cut-out, so the two layers float apart
const BACKS = {26:'images/ep26-back.webp', 31:'images/ep31-back.webp', 30:'images/ep30-back.webp', 32:'images/ep32-back.webp', 33:'images/ep33-back.webp', 36:'images/ep36-back.webp', 7:'images/ep07-back.webp', 8:'images/ep08-back.webp', 1:'images/ep01-back.webp', 20:'images/ep20-back.webp', 18:'images/ep18-back.webp', 15:'images/ep15-back.webp', 2:'images/ep02-back.webp', 27:'images/ep27-back.webp', 29:'images/ep29-back.webp', 28:'images/ep28-back.webp', 34:'images/ep34-back.webp', 35:'images/ep35-back.webp', 37:'images/ep37-back.webp', 9:'images/ep09-back.webp', 17:'images/ep17-back.webp', 14:'images/ep14-back.webp', 25:'images/ep25-back.webp', 22:'images/ep22-back.webp', 13:'images/ep13-back.webp', 3:'images/ep03-back.webp', 21:'images/ep21-back.webp', 24:'images/ep24-back.webp', 23:'images/ep23-back.webp', 16:'images/ep16-back.webp', 19:'images/ep19-back.webp', 12:'images/ep12-back.webp', 10:'images/ep10-back.webp', 5:'images/katoya-back.webp', 6:'images/katoya-back.webp', 4:'images/ep04-back.webp', 11:'images/ep11-back.webp'};
// the top layer is always drawn a little bigger than its photo (1.12 times); set a number here to change one episode
const FRONT_SCALE = {};
return {EPS, GENRE, PHOTOS, GENRE_LABEL, VIDEOS, CLIPS, JA, DJS, BACKS, FRONT_SCALE};
})();
