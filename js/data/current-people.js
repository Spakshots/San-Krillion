// Frozen December 2026 snapshots of official team rosters and public council announcements.
// Do not edit these answer sets after their daily boards open; make a new bank for a new season.
(()=>{
const sports={
  "football": {
    "source": "https://goaztecs.com/sports/football/roster/season/2026",
    "label": "Football · 2026",
    "names": [
      "Nathan Acevedo",
      "Lucan Amituanai",
      "Brian Borjon",
      "Joseph Borjon",
      "Jacob Bostick",
      "Donovan Brown",
      "Brady Campbell",
      "Braylon Cardwell",
      "Will Cianfrini",
      "Krishna Clay",
      "Dominic Coelho",
      "Amari Comier",
      "Cameron Cooper",
      "Camden Cowgill",
      "Josiah Cox",
      "Delon Craft Jr.",
      "Daishaun Davis",
      "Kainoa Davis",
      "Solomon Davis",
      "Jayden Denegal",
      "Carson Diehl",
      "Cooper DiLeva",
      "Aldrich Doe",
      "Tashi Dorje",
      "Dareon Edmonds",
      "Jack Ellis",
      "Kalan Ellis",
      "Bert Emanuel Jr.",
      "Oberhiri Eyafe",
      "Kime Fangupo",
      "Malachi Finau",
      "Jackson Ford",
      "Lane Garner",
      "Max Garrison",
      "Isaiah Green",
      "Parker Guiltinan",
      "Sione Hala",
      "Dean Harrington",
      "Jaylon Hawkins",
      "Rahmeer Henderson",
      "Nate Henrich",
      "Brady Hill",
      "Josh Hunter",
      "Dennis Jones",
      "Ikbahl Kassim",
      "Crosby Kelly",
      "Javion Kinnard",
      "Alijah Lash",
      "Robby Lavata'i",
      "Tainoa Lave",
      "Evan Lawrence",
      "Tano Letuli",
      "Jeramiah Lewis",
      "Gavriel Lightfoot",
      "Mike Lindsay",
      "Justius Lowe",
      "Jack Lua",
      "Isaac Lucas",
      "Josiah Lucas",
      "Charlton Luniewski",
      "Mercer Luniewski",
      "Carsten Mamaril",
      "Cam May",
      "Jelani McLaughlin",
      "Matthew Mercado",
      "Elijah Muliufi",
      "Jordan Napier",
      "Javari Nash",
      "Brady Nassar",
      "Harlem Nellum",
      "Delphyn Ngaleu",
      "Jason Oliver",
      "De'yhare Overstreet-Glover",
      "Roman Paseka",
      "Connor Poulson",
      "Tyler Prasuhn",
      "Cammeron Purnell",
      "Djibril Rahman",
      "Caleb Ricks",
      "Stone Saunders",
      "Chase Schubert",
      "Noah Serna",
      "Ayo Shotomide-King",
      "Chase Shumate",
      "Dalesean Staley",
      "Jamison Starks",
      "Derek Stevenson",
      "Charlie Stewart",
      "Lucky Sutton",
      "Koi Taiese",
      "Aaron Tasin",
      "Tuaoa Tauili'ili",
      "Jordin Thomas",
      "Jalen Thomeson",
      "Parker Threatt",
      "Draiden Trudeau",
      "Kaimana Tufaga",
      "Justice Turner",
      "Craig Walker",
      "Kai Wallin",
      "Harrison Walters",
      "Michael Levelle Watkins",
      "Jelani Whitmore",
      "Jarvis Williams",
      "Luke Williams",
      "Prince Williams",
      "Ashdon Wnetrzak",
      "Ryan Wolfer"
    ]
  },
  "mens-basketball": {
    "source": "https://goaztecs.com/sports/mens-basketball/roster/season/2026-27",
    "label": "Men’s basketball · 2026–27",
    "names": [
      "David Torresani",
      "Chance Gladden",
      "Elzie Harrington",
      "Zach White",
      "Latrell Davis",
      "Samson Mashebinu",
      "Luka Skoric",
      "Tae Simmons",
      "Raymar Gonzales",
      "Cooper Cornelius",
      "Isaiah Sy",
      "Luca Vincini",
      "Nick Anderson",
      "Jel Malek",
      "Thokbor Majak",
      "Bear Cherry"
    ]
  },
  "womens-basketball": {
    "source": "https://goaztecs.com/sports/womens-basketball/roster/season/2026-27",
    "label": "Women’s basketball · 2026–27",
    "names": [
      "Kennedy Lee",
      "Alayna Kraus",
      "Ellie Chen",
      "Alyssa Jackson",
      "Izzy Navarro",
      "Natalia Martinez",
      "Maria Konstantinidou",
      "Mairead Hearty",
      "Bailey Barnhard",
      "Eva DeChent",
      "Naomi Panganiban",
      "Dionne Madjo",
      "Mayenabasi Akpan",
      "Nayli Padilla"
    ]
  },
  "volleyball": {
    "source": "https://goaztecs.com/sports/volleyball/roster/season/2026",
    "label": "Women’s volleyball · 2026",
    "names": [
      "Gianna Bender",
      "Annelise Rising",
      "Zara Stewart",
      "Layla Austin",
      "Logan Cary",
      "Ella Schabort",
      "Annabelle De Jager",
      "Lauranta Iyalekhue",
      "Taelyn Bentley",
      "Stephanie Gonzalez",
      "Tessa Schouten",
      "Haylee Brown",
      "Nazare Judd",
      "Mila Gehlen",
      "Chelsea Cocks",
      "Rylie Sengdara",
      "Kendall Mairs"
    ]
  },
  "womens-soccer": {
    "source": "https://goaztecs.com/sports/womens-soccer/roster/season/2026",
    "label": "Women’s soccer · 2026",
    "names": [
      "Sammy Martinez",
      "Kenzie Yoder",
      "Kailey Carlen",
      "Naima Castro",
      "Charlie Gerson",
      "Kana Smith",
      "Alexandra Myrestam",
      "Lily Boudet",
      "Alannah Gonzales",
      "Kenny Moore",
      "Alana Beasley",
      "KK Chowana-Bandhu",
      "Rory Schank",
      "Victoria Miller",
      "Alexyz Nakamoto",
      "Alexis Leath",
      "Maya Stinson",
      "Eva Wierzbowski",
      "Katie Senn",
      "Mia DeJohn",
      "Emma Fuller",
      "Briahna Gieger",
      "Mia Hambro Svendsen",
      "Karoline Lundstrom",
      "Eva Wees"
    ]
  }
};
const ifc=["Brendan Messinger", "Yuu Duffy", "Dimitri Perez", "Ben Berger", "Glenn Powers", "Oliver Chase", "Dominic Wetton", "Blane Austin", "Weston Hory", "Nate Anderson", "Charlie Leonard"];
const cpa=["Macy Clark", "Makenna James", "Nikki Argüello", "Akshaya Bollepalli", "Macy Peay", "Emma Nuti", "Sophie Denny", "Hannah Hirsch", "Emilee Smith", "Megan Jue", "Rosario Ramos", "Soleil Dam", "Lily Stockwell", "Rayna Ganju"];
const greekSource='https://sacd.sdsu.edu/student-life-leadership/fraternity-and-sorority-life/chapter-council-leadership';
const sportsRows=Object.values(sports).flatMap(team=>team.names.map(name=>[name,team.label]));
const familiar=new Map([['Trey White',15],['Elzie Harrington',26],['Bear Cherry',34],['Naomi Panganiban',25],['Eva DeChent',33],['Gianna Bender',45],['Sammy Martinez',52]]);
function peopleBank(id,tag,prompt,hint,sources,rows,known=new Map()){
 const uniq=new Map(rows.map(([name,label])=>[Mesa.norm(name),[name,label]]));
 const counts=new Map();
 const last=name=>name.replace(/\s+(?:Jr\.?|Sr\.?|I{2,3}|IV)$/i,'').split(/\s+/).at(-1);
 for(const [name] of uniq.values()){const key=Mesa.norm(last(name));counts.set(key,(counts.get(key)||0)+1)}
 const tiers=[53,61,67,72,76,80,84,88,92,95];
 const items=[...uniq.values()].map(([name,label],i)=>{
  let names=[name],short=last(name),key=Mesa.norm(short);
  if(key.length>=3&&!uniq.has(key)&&counts.get(key)===1)names.push(short);
  const points=known.get(name)??tiers[(i*7+3)%tiers.length];
  return {names,label,points}
 });
 const q=weekBank(id,tag,prompt,hint,sources,items.map(x=>x.names.join('|')+':'+x.points).join(';'));
 q.a.forEach((a,i)=>{a.note=items[i].label});
}
peopleBank('current-aztecs-26','On the roster','Name an SDSU varsity athlete on a 2026 or 2026–27 roster.',
 'Football, men’s or women’s basketball, women’s volleyball, and women’s soccer count. A last name works if it’s unique.',
 Object.values(sports).map(t=>t.source),sportsRows,familiar);
peopleBank('current-ifc-board-26','Fraternity leadership','Name a member of SDSU’s fall 2026 Interfraternity Council executive board.',
 'Think IFC officers, rather than every member of an individual fraternity. A unique last name counts.',
 ['https://www.sdsuifc.net/',greekSource],ifc.map(n=>[n,'Interfraternity Council · Fall 2026']),new Map([[ifc[0],17],[ifc[1],26],[ifc[2],33]]));
peopleBank('current-cpa-board-26','Sorority leadership','Name a member of SDSU’s 2026 College Panhellenic executive board.',
 'Think council officers, rather than every member of an individual sorority. A unique last name counts.',
 ['https://www.linkedin.com/posts/sdsu-college-panhellenic-association_sdsu-panhellenic-sororitylife-activity-7440493961288347649-6dlg',greekSource],
 cpa.map(n=>[n,'College Panhellenic Association · 2026']),new Map([[cpa[0],17],[cpa[1],27],[cpa[2],36]]));
})();
