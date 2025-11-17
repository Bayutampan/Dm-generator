    // Initialize Vanta.js background
        VANTA.GLOBE({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x3b82f6,
            backgroundColor: 0x111827,
            size: 0.8
        });

        // Initialize AOS and Feather Icons
        document.addEventListener('DOMContentLoaded', () => {
            AOS.init();
            feather.replace();

            // Event Data
            const eventTypes = {
                combat: [
                    "Ambush by bandits", "Monster attack", "Trap triggers", "Rival adventurers", 
                    "Guard patrol", "Wild animal attack", "Duel challenge", "Arena combat"
                ],
                social: [
                    "Noble party", "Tavern brawl", "Street performance", "Public execution", 
                    "Wedding celebration", "Funeral procession", "Market day", "Religious ceremony"
                ],
                exploration: [
                    "Hidden passage found", "Ancient ruins discovered", "Natural disaster", 
                    "Weather change", "Resource discovery", "Landmark spotted", "Terrain hazard", 
                    "Lost traveler"
                ],
                mystery: [
                    "Murder scene", "Missing person", "Strange lights", "Cursed item", 
                    "Haunted location", "Secret message", "Mysterious illness", "Prophetic dream"
                ],
                travel: [
                    "Roadblock", "Bridge out", "Ferry available", "Caravan passing", 
                    "Inn ahead", "Dangerous shortcut", "Friendly traveler", "Merchant convoy"
                ]
            };

            const eventIntensities = {
                minor: ["A simple encounter with minimal consequences"],
                moderate: ["A standard encounter with some challenge"],
                major: ["A significant event that could change the course of things"],
                extreme: ["A game-changing event with major consequences"]
            };

            const eventComplications = [
                "Unexpected ally appears",
                "Hidden danger revealed",
                "Time pressure is introduced",
                "Moral dilemma arises",
                "Valuable item is at stake",
                "Secret information is revealed",
                "Weather turns for the worse",
                "Local authorities get involved"
            ];

            const eventRewards = [
                "Small treasure found",
                "Valuable information gained",
                "New ally made",
                "Reputation increased",
                "Skill or ability improved",
                "Quest offered",
                "Mystery solved",
                "Danger avoided"
            ];
            
            // Event Generator
            document.getElementById('generateEvent').addEventListener('click', () => {
                const typeSelect = document.getElementById('eventType').value;
                const intensitySelect = document.getElementById('eventIntensity').value;
                
                // Determine event type
                let type;
                if (typeSelect === 'random') {
                    const types = Object.keys(eventTypes);
                    type = types[Math.floor(Math.random() * types.length)];
                } else {
                    type = typeSelect;
                }
                
                // Get random event of selected type
                const typeEvents = eventTypes[type];
                const event = typeEvents[Math.floor(Math.random() * typeEvents.length)];
                
                // Get intensity description
                const intensity = eventIntensities[intensitySelect][0];
                
                // Random complication and reward
                const complication = eventComplications[Math.floor(Math.random() * eventComplications.length)];
                const reward = eventRewards[Math.floor(Math.random() * eventRewards.length)];
                
                // Display result
                const eventResult = document.getElementById('eventResult');
                const eventDetails = document.getElementById('eventDetails');
                
                eventDetails.innerHTML = `
                    <p class="mb-1"><span class="font-semibold">Type:</span> ${type.charAt(0).toUpperCase() + type.slice(1)}</p>
                    <p class="mb-1"><span class="font-semibold">Intensity:</span> ${intensity.charAt(0).toUpperCase() + intensity.slice(1)}</p>
                    <p class="mb-2 font-semibold text-purple-300">${event}</p>
                    <p class="mb-1"><span class="font-semibold">Complication:</span> ${complication}</p>
                    <p class="mb-1"><span class="font-semibold">Potential Reward:</span> ${reward}</p>
                    <p class="mt-2 italic text-gray-400">Use this event to add depth to your adventure!</p>
                `;
                
                eventResult.classList.remove('hidden');
                eventResult.classList.add('result-pop');
                setTimeout(() => eventResult.classList.remove('result-pop'), 300);
            });

            // NPC Data
            const npcRaces = {
                human: ["Human"],
                elf: ["High Elf", "Wood Elf", "Dark Elf (Drow)"],
                dwarf: ["Mountain Dwarf", "Hill Dwarf"],
                halfling: ["Lightfoot Halfling", "Stout Halfling"],
                gnome: ["Forest Gnome", "Rock Gnome"],
                "half-elf": ["Half-Elf"],
                "half-orc": ["Half-Orc"],
                tiefling: ["Tiefling"],
                dragonborn: ["Black Dragonborn", "Blue Dragonborn", "Brass Dragonborn", "Bronze Dragonborn", "Copper Dragonborn", "Gold Dragonborn", "Green Dragonborn", "Red Dragonborn", "Silver Dragonborn", "White Dragonborn"]
            };

            const npcNames = {
                male: ["Aldric", "Borin", "Cedric", "Dain", "Eldrin", "Fargrim", "Gareth", "Hrothgar", "Ivar", "Jorund", "Kael", "Lorik", "Morgrim", "Njal", "Orin", "Pavel", "Quinn", "Ragnar", "Sven", "Torvald", "Ulric", "Varg", "Wulfric", "Xander", "Yngvar", "Zarek"],
                female: ["Aelith", "Bryn", "Cora", "Dagna", "Eira", "Freya", "Gwen", "Helga", "Idril", "Jora", "Kara", "Lilith", "Mira", "Nadia", "Olwen", "Petra", "Quinn", "Runa", "Sigrid", "Thora", "Ulla", "Vera", "Wynne", "Xara", "Ylva", "Zora"],
                "non-binary": ["Ari", "Bex", "Cael", "Dax", "Eli", "Fin", "Gale", "Hav", "Iris", "Jax", "Kai", "Lux", "Mika", "Nyx", "Oren", "Pax", "Quill", "Remy", "Sage", "Tav", "Umi", "Vex", "Wren", "Xan", "Yael", "Zeph"]
            };

            const npcOccupations = [
                "Merchant", "Guard", "Noble", "Priest", "Blacksmith", "Bard", "Hermit", "Scholar", 
                "Innkeeper", "Farmer", "Hunter", "Miner", "Sailor", "Soldier", "Thief", "Assassin", 
                "Alchemist", "Apothecary", "Baker", "Butcher", "Carpenter", "Cook", "Fisher", "Herbalist", 
                "Jeweler", "Leatherworker", "Mason", "Painter", "Potter", "Tailor", "Weaver", "Adventurer"
            ];

            const npcTraits = [
                "Absent-minded", "Ambitious", "Brave", "Calm", "Cheerful", "Clumsy", "Cowardly", "Cruel", 
                "Curious", "Dishonest", "Energetic", "Friendly", "Generous", "Greedy", "Grumpy", "Honest", 
                "Hot-headed", "Kind", "Lazy", "Loyal", "Mysterious", "Nervous", "Patient", "Proud", 
                "Quiet", "Rude", "Selfish", "Serious", "Shy", "Silly", "Smart", "Stubborn", "Suspicious", 
                "Talkative", "Wise", "Witty"
            ];

            const npcSecrets = [
                "Is secretly a werewolf", "Is a wanted criminal", "Is a noble in disguise", 
                "Knows the location of a hidden treasure", "Is a doppelganger", "Is a spy", 
                "Has a cursed item", "Is being blackmailed", "Is actually dead (undead)", 
                "Is a dragon in human form", "Is plotting a rebellion", "Is a cult member", 
                "Has prophetic dreams", "Is being hunted by assassins", "Is a ghost possessing a body"
            ];

            // Enemy Data
            const enemyTypes = {
                humanoid: ["Bandit", "Cultist", "Gladiator", "Guard", "Knight", "Mercenary", "Noble", "Priest", "Scout", "Spy", "Thug", "Tribal Warrior"],
                beast: ["Ape", "Bear", "Boar", "Crocodile", "Giant Rat", "Giant Spider", "Lion", "Panther", "Poisonous Snake", "Wolf"],
                undead: ["Ghoul", "Skeleton", "Zombie", "Wight", "Specter", "Shadow", "Revenant", "Mummy"],
                fiend: ["Imp", "Quasit", "Hell Hound", "Nightmare", "Succubus/Incubus", "Cambion"],
                dragon: ["Wyrmling", "Young Dragon", "Adult Dragon", "Ancient Dragon"],
                elemental: ["Air Elemental", "Earth Elemental", "Fire Elemental", "Water Elemental"],
                aberration: ["Beholder", "Mind Flayer", "Nothic", "Rust Monster", "Slaad"]
            };

            const enemyNames = {
                humanoid: ["Grak", "Vorn", "Zarrak", "Keth", "Morg", "Thokk", "Ragnar", "Hrothgar", "Ulric", "Grimnir"],
                beast: ["Claws", "Fang", "Growler", "Ripper", "Snapper", "Stalker", "Terror", "Mauler", "Gore", "Venom"],
                undead: ["The Rotting One", "Boneclaw", "Soulreaper", "Gravewalker", "Dread", "The Hollow", "Nightshade", "Wither"],
                fiend: ["Bloodtide", "Doombringer", "Hellspawn", "Inferno", "Malice", "Plague", "Torment", "Vile"],
                dragon: ["Frostfang", "Emberclaw", "Stormwing", "Deathscale", "Doomheart", "Shadowmaw", "Bloodtalon"],
                elemental: ["The Living Storm", "Earthshaker", "Flameborn", "Tidecaller", "The Eternal Gale", "The Molten Core"],
                aberration: ["Mindflayer", "The Watcher", "The Hungering One", "Voidspawn", "The Twisted", "The Unseen"]
            };

            const enemyStats = {
                easy: { hp: "2d6+2", ac: 12, attack: "+3", damage: "1d6+1", xp: 50 },
                medium: { hp: "4d8+4", ac: 14, attack: "+5", damage: "2d6+2", xp: 100 },
                hard: { hp: "8d10+8", ac: 16, attack: "+7", damage: "3d6+3", xp: 200 },
                deadly: { hp: "12d12+12", ac: 18, attack: "+9", damage: "4d6+4", xp: 450 }
            };

            const enemyAbilities = [
                "Multiattack (can make 2 attacks per turn)",
                "Pack Tactics (advantage when near allies)",
                "Regeneration (regains 5 HP at start of turn)",
                "Magic Resistance (advantage on saving throws)",
                "Charge (extra damage when moving 20ft straight)",
                "Poisonous (attacks deal extra poison damage)",
                "Fear Aura (creatures within 10ft must save or be frightened)",
                "Darkvision (can see in darkness up to 60ft)",
                "Spellcasting (can cast 1-3 spells)",
                "Legendary Resistance (can choose to succeed on a failed save 1/day)"
            ];

            // NPC Generator
            document.getElementById('generateNpc').addEventListener('click', () => {
                const raceSelect = document.getElementById('npcRace').value;
                const genderSelect = document.getElementById('npcGender').value;
                const occupationSelect = document.getElementById('npcOccupation').value;
                
                // Determine race
                let race;
                if (raceSelect === 'random') {
                    const races = Object.keys(npcRaces);
                    race = npcRaces[races[Math.floor(Math.random() * races.length)]][0];
                } else {
                    const subraces = npcRaces[raceSelect];
                    race = subraces[Math.floor(Math.random() * subraces.length)];
                }
                
                // Determine gender and name
                let gender;
                if (genderSelect === 'random') {
                    const genders = Object.keys(npcNames);
                    gender = genders[Math.floor(Math.random() * genders.length)];
                } else {
                    gender = genderSelect;
                }
                const name = npcNames[gender][Math.floor(Math.random() * npcNames[gender].length)];
                
                // Determine occupation
                let occupation;
                if (occupationSelect === 'random') {
                    occupation = npcOccupations[Math.floor(Math.random() * npcOccupations.length)];
                } else {
                    occupation = occupationSelect;
                }
                
                // Random traits and secret
                const trait1 = npcTraits[Math.floor(Math.random() * npcTraits.length)];
                let trait2;
                do {
                    trait2 = npcTraits[Math.floor(Math.random() * npcTraits.length)];
                } while (trait2 === trait1);
                
                const secret = npcSecrets[Math.floor(Math.random() * npcSecrets.length)];
                
                // Display result
                const npcResult = document.getElementById('npcResult');
                const npcDetails = document.getElementById('npcDetails');
                
                npcDetails.innerHTML = `
                    <p class="mb-1"><span class="font-semibold">Name:</span> ${name}</p>
                    <p class="mb-1"><span class="font-semibold">Race:</span> ${race}</p>
                    <p class="mb-1"><span class="font-semibold">Gender:</span> ${gender.charAt(0).toUpperCase() + gender.slice(1)}</p>
                    <p class="mb-1"><span class="font-semibold">Occupation:</span> ${occupation}</p>
                    <p class="mb-1"><span class="font-semibold">Personality:</span> ${trait1} and ${trait2}</p>
                    <p class="mb-1"><span class="font-semibold">Secret:</span> ${secret}</p>
                `;
                
                npcResult.classList.remove('hidden');
                npcResult.classList.add('result-pop');
                setTimeout(() => npcResult.classList.remove('result-pop'), 300);
            });

            // Enemy Generator
            document.getElementById('generateEnemy').addEventListener('click', () => {
                const difficulty = document.getElementById('enemyDifficulty').value;
                const typeSelect = document.getElementById('enemyType').value;
                const environmentSelect = document.getElementById('enemyEnvironment').value;
                
                // Determine type
                let type;
                if (typeSelect === 'random') {
                    const types = Object.keys(enemyTypes);
                    type = types[Math.floor(Math.random() * types.length)];
                } else {
                    type = typeSelect;
                }
                
                // Get random enemy of selected type
                const typeEnemies = enemyTypes[type];
                const enemyTypeName = typeEnemies[Math.floor(Math.random() * typeEnemies.length)];
                const enemyName = enemyNames[type][Math.floor(Math.random() * enemyNames[type].length)];
                
                // Get stats based on difficulty
                const stats = enemyStats[difficulty];
                
                // Random abilities (1-3)
                const abilityCount = Math.floor(Math.random() * 3) + 1;
                const selectedAbilities = [];
                const tempAbilities = [...enemyAbilities];
                
                for (let i = 0; i < abilityCount; i++) {
                    const randomIndex = Math.floor(Math.random() * tempAbilities.length);
                    selectedAbilities.push(tempAbilities.splice(randomIndex, 1)[0]);
                }
                
                // Display result
                const enemyResult = document.getElementById('enemyResult');
                const enemyDetails = document.getElementById('enemyDetails');
                
                enemyDetails.innerHTML = `
                    <p class="mb-1"><span class="font-semibold">Name:</span> ${enemyName} the ${enemyTypeName}</p>
                    <p class="mb-1"><span class="font-semibold">Type:</span> ${type.charAt(0).toUpperCase() + type.slice(1)}</p>
                    <p class="mb-1"><span class="font-semibold">Difficulty:</span> ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</p>
                    <p class="mb-1"><span class="font-semibold">HP:</span> ${stats.hp} (average ${eval(stats.hp.replace('d', '*').replace('+', '+'))})</p>
                    <p class="mb-1"><span class="font-semibold">AC:</span> ${stats.ac}</p>
                    <p class="mb-1"><span class="font-semibold">Attack:</span> ${stats.attack}</p>
                    <p class="mb-1"><span class="font-semibold">Damage:</span> ${stats.damage}</p>
                    <p class="mb-1"><span class="font-semibold">XP:</span> ${stats.xp}</p>
                    <p class="mb-1"><span class="font-semibold">Abilities:</span></p>
                    <ul class="list-disc list-inside">
                        ${selectedAbilities.map(ability => `<li>${ability}</li>`).join('')}
                    </ul>
                `;
                
                enemyResult.classList.remove('hidden');
                enemyResult.classList.add('result-pop');
                setTimeout(() => enemyResult.classList.remove('result-pop'), 300);
            });

            // Dice Roller
            document.getElementById('rollDice').addEventListener('click', () => {
                const diceType = document.getElementById('diceType').value;
                const diceCount = parseInt(document.getElementById('diceCount').value);
                const modifier = parseInt(document.getElementById('diceModifier').value);
                
                // Get dice value (d20 -> 20)
                const diceValue = parseInt(diceType.substring(1));
                
                // Roll animation
                const diceResult = document.getElementById('diceResult');
                const diceDetails = document.getElementById('diceDetails');
                
                diceResult.classList.remove('hidden');
                diceDetails.innerHTML = '<div class="text-center py-4"><i data-feather="loader" class="animate-spin text-2xl"></i></div>';
                feather.replace();
                
                diceResult.classList.add('dice-rolling');
                setTimeout(() => {
                    diceResult.classList.remove('dice-rolling');
                    
                    // Roll the dice
                    let rolls = [];
                    let total = 0;
                    
                    for (let i = 0; i < diceCount; i++) {
                        const roll = Math.floor(Math.random() * diceValue) + 1;
                        rolls.push(roll);
                        total += roll;
                    }
                    
                    total += modifier;
                    
                    // Display results
                    let resultText = '';
                    
                    if (diceCount > 1) {
                        resultText += `<p class="mb-1">Rolls: ${rolls.join(', ')}</p>`;
                        if (modifier !== 0) {
                            const modSign = modifier > 0 ? '+' : '';
                            resultText += `<p class="mb-1">Total: ${rolls.reduce((a, b) => a + b, 0)} ${modSign}${modifier} = <span class="font-bold">${total}</span></p>`;
                        } else {
                            resultText += `<p class="mb-1">Total: <span class="font-bold">${total}</span></p>`;
                        }
                    } else {
                        if (modifier !== 0) {
                            const modSign = modifier > 0 ? '+' : '';
                            resultText += `<p class="mb-1">Result: ${rolls[0]} ${modSign}${modifier} = <span class="font-bold">${total}</span></p>`;
                        } else {
                            resultText += `<p class="mb-1">Result: <span class="font-bold">${total}</span></p>`;
                        }
                    }
                    
                    // Special messages for natural 1 or 20 on d20
                    if (diceType === 'd20') {
                        if (rolls.includes(1)) {
                            resultText += `<p class="mt-2 text-red-400 font-semibold">Critical Failure!</p>`;
                        }
                        if (rolls.includes(20)) {
                            resultText += `<p class="mt-2 text-green-400 font-semibold">Critical Success!</p>`;
                        }
                    }
                    
                    diceDetails.innerHTML = resultText;
                    diceResult.classList.add('result-pop');
                    setTimeout(() => diceResult.classList.remove('result-pop'), 300);
                }, 500);
            });
        });