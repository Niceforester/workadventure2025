/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";

console.log('Script for outdoors started successfully');

let currentPopup: any = undefined;
let currentActionMessage: any = undefined;
let playerInNpcZone = false;

// Waiting for the API to be ready
WA.onInit().then(() => {
    console.log('Scripting API ready');
    console.log('Player tags: ',WA.player.tags)

    // === NPC ZONE ===
    WA.room.area.onEnter('npcZone').subscribe(() => {
        console.log("Player entered NPC zone");
        playerInNpcZone = true;

        currentActionMessage = WA.ui.displayActionMessage({
            message: "Press SPACE to see credits!",
            callback: () => {
                if (!playerInNpcZone) {
                    console.log("Ignored SPACE press: player already left zone");
                    return;
                }

                console.log("SPACE pressed - opening NPC popup");
                currentPopup = WA.ui.openPopup("", "Credits: \n → Wissenschaftliche Arbeiten, ein Selbstlernkurs in Form eines Serious Game. Erstellt von Chaimae, Jojo aka. Johannes Schönwälder und Sally;           \n→ Pipoya (https://pipoya.itch.io/pipoya-free-rpg-character-sprites-32x32);           \n→ Mit großem Dank zur Verfügungstellung des Projektes: Wissenschaftliche Arbeiten, ein Selbstlernkurs in Form eines Serious Game. Erstellt von Erik Petersen, Kiara Schunk, Max Hollermann und Merlin Schuckert;           \n→ WorkAdventure (https://WorkAdventu.re),\nLicense: CC-BY-SA 3.0 (http://creativecommons.org/licenses/by-sa/3.0/)", []);

            }
        });
    });

    WA.room.area.onLeave('npcZone').subscribe(() => {
        playerInNpcZone = false;
        closeActionMessage();
        closePopup();
    });
    
    // The line below bootstraps the Scripting API Extra library that adds a number of advanced properties/features to WorkAdventure
    bootstrapExtra().then(() => {
        console.log('Scripting API Extra ready');
    }).catch(e => console.error(e));

}).catch(e => console.error(e));

function closePopup(){
    if (currentPopup && typeof currentPopup.close === 'function') {
        currentPopup.close();
    }
    currentPopup = undefined;
}

function closeActionMessage() {
    if (currentActionMessage && typeof currentActionMessage.remove === 'function') {
        currentActionMessage.remove();
    }
    currentActionMessage = undefined;
}


//import { dialogData, CharacterName } from "./alltext";


// Koordinaten für jede Frage
const removableTilesCoordinates: { [key: string]: Array<{x: number, y: number}> } = { //bushes = removable tiles
    "treeQuiz1": [
        {x: 47, y: 35}, {x: 48, y: 35}, {x: 49, y: 35}, {x: 50, y: 35}, {x: 53, y: 37}, {x: 54, y:37} //done
    ],
    "treeQuiz2": [
        {x: 47, y: 28}, {x: 48, y: 28}, {x: 53, y: 28}, {x: 54, y: 28}, 
        {x: 51, y: 29}, {x: 52, y: 29} //done
    ],
    "treeQuiz3": [
        {x: 47, y: 21}, {x: 48, y: 21}, {x: 51, y: 21}, {x: 52, y: 21},
        {x: 53, y: 22}, {x: 54, y: 22} //done 
    ],
    "treeQuiz4": [
        {x: 52, y: 13}, {x: 53, y: 13},
        {x: 47, y: 14}, {x: 48, y: 14} //done
    ],
    "treeQuiz5": [
        {x: 40, y: 9}, {x: 41, y: 9},
        {x: 39, y: 10}, {x: 40, y: 10} //done
    ],
    "treeQuiz6": [
        {x: 28, y: 9}, {x: 29, y: 9},
        {x: 27, y: 13}, {x: 28, y: 13} //done
    ],
    "treeQuiz7": [
        {x: 22, y: 9}, {x: 23, y: 9},
        {x: 21, y: 13}, {x: 22, y: 13} //done
    ],
    "treeQuiz8": [
        {x: 9, y: 16}, {x: 10, y: 16},
        {x: 11, y: 17}, {x: 12, y: 17},
        {x: 15, y: 18}, {x: 16, y: 18} //done
    ],
    "treeQuiz9": [
        {x: 15, y: 25}, {x: 16, y: 25},
        {x: 9, y: 26}, {x: 10, y: 26}, {x: 13, y: 26}, {x: 14, y: 26} //done
    ],
    // TODO: 10 bis 12 noch überall anders implementieren
    "treeQuiz10": [
        {x: 13, y: 32}, {x: 14, y: 32},
        {x: 9, y: 33}, {x: 10, y: 33}, {x: 15, y: 33}, {x: 16, y: 33} //done
    ],
    "treeQuiz11": [
        {x: 9, y: 38}, {x: 10, y: 38}, {x: 14, y: 38},
        {x: 11, y: 39}, {x: 12, y: 39}, {x: 15, y: 39}, {x: 16, y: 39} //done
    ],
    "treeQuiz12": [
        {x: 15, y: 44}, {x: 16, y: 44},
        {x: 13, y: 45}, {x: 14, y: 45},
        {x: 9, y: 46}, {x: 10, y: 46}, //done

        {x: 53, y: 42}, {x: 54, y: 42},
        {x: 47, y: 43}, {x: 48, y: 43}, {x: 51, y: 43}, {x: 52, y: 43} //done
    ]
};

// Koordinaten für jede Frage
const removableCollisionCoordinates: { [key: string]: Array<{x: number, y: number}> } = { //removable collisions
    "treeQuiz1": [
        {x: 47, y: 35}, {x: 48, y: 35}, {x: 49, y: 35}, {x: 50, y: 35}, {x: 53, y: 37}, {x: 54, y:37} //done
    ],
    "treeQuiz2": [
        {x: 47, y: 28}, {x: 48, y: 28}, {x: 53, y: 28}, {x: 54, y: 28}, {x: 55, y: 28},
        {x: 51, y: 29}, {x: 52, y: 29} //done
    ],
    "treeQuiz3": [
        {x: 47, y: 21}, {x: 48, y: 21}, {x: 51, y: 21}, {x: 52, y: 21},
        {x: 53, y: 22}, {x: 54, y: 22}, {x: 55, y: 22} //done
    ],
    "treeQuiz4": [
        {x: 52, y: 13}, {x: 53, y: 13}, {x: 54, y: 13},
        {x: 47, y: 14}, {x: 48, y: 14} //done
    ],
    "treeQuiz5": [
        {x: 40, y: 9}, {x: 41, y: 9},
        {x: 39, y: 10}, {x: 40, y: 10},
        {x: 39, y: 11}, {x: 40, y: 11},
        {x: 39, y: 12}, {x: 40, y: 12} //done
    ],
    "treeQuiz6": [
        {x: 28, y: 9}, {x: 29, y: 9},
        {x: 27, y: 10},
        {x: 27, y: 11},
        {x: 27, y: 13}, {x: 28, y: 13} //done
    ],
    "treeQuiz7": [
        {x: 22, y: 9}, {x: 23, y: 9},
        {x: 23, y: 10}, {x: 24, y: 10},
        {x: 23, y: 11}, {x: 24, y: 11},
        {x: 21, y: 13}, {x: 22, y: 13} //done
    ],
    "treeQuiz8": [
        {x: 8, y: 16}, {x: 9, y: 16}, {x: 10, y: 16},
        {x: 11, y: 17}, {x: 12, y: 17},
        {x: 15, y: 18}, {x: 16, y: 18} //done
    ],
    "treeQuiz9": [
        {x: 15, y: 25}, {x: 16, y: 25},
        {x: 8, y: 26}, {x: 9, y: 26}, {x: 10, y: 26}, {x: 13, y: 26}, {x: 14, y: 26} //done
    ],
    // TODO: 10 bis 12 noch überall anders implementieren
    "treeQuiz10": [
        {x: 13, y: 32}, {x: 14, y: 32},
        {x: 9, y: 33}, {x: 10, y: 33}, {x: 15, y: 33}, {x: 16, y: 33} //done
    ],
    "treeQuiz11": [
        {x: 8, y: 38}, {x: 9, y: 38}, {x: 10, y: 38}, {x: 14, y: 38},
        {x: 11, y: 39}, {x: 12, y: 39}, {x: 15, y: 39}, {x: 16, y: 39} //done
    ],
    "treeQuiz12": [
        {x: 15, y: 44}, {x: 16, y: 44},
        {x: 13, y: 45}, {x: 14, y: 45},
        {x: 8, y: 46}, {x: 9, y: 46}, {x: 10, y: 46},

        {x: 53, y: 42}, {x: 54, y: 42}, {x: 55, y: 42},
        {x: 47, y: 43}, {x: 48, y: 43}, {x: 51, y: 43}, {x: 52, y: 43} //done
    ]
};

const areasToDelete: { [key: string]: string[] } = {
    "treeQuiz1": ["treeQuiz1"], 
    "treeQuiz2": ["treeQuiz2"],
    "treeQuiz3": ["treeQuiz3"],
    "treeQuiz4": ["treeQuiz4"],
    "treeQuiz5": ["treeQuiz5"],
    "treeQuiz6": ["treeQuiz6"],
    "treeQuiz7": ["treeQuiz7"],
    "treeQuiz8": ["treeQuiz8"],
    "treeQuiz9": ["treeQuiz9"],
    "treeQuiz10": ["treeQuiz10"],
    "treeQuiz11": ["treeQuiz11"],
    "treeQuiz12": ["treeQuiz12"]
};

const treesCoordinates: { [key: string]: Array<{x: number, y: number}> } = {
    "treeQuiz1": [
        {x: 52, y: 37}
    ],
    "treeQuiz2": [
        {x: 50, y: 29}
    ],
    "treeQuiz3": [
        {x: 50, y: 23}
    ],
    "treeQuiz4": [
        {x: 50, y: 15}
    ],
    "treeQuiz5": [
        {x: 41, y: 13}
    ],
    "treeQuiz6": [
        {x: 28, y: 12}
    ],
    "treeQuiz7": [
        {x: 23, y: 13}
    ],
    "treeQuiz8": [
        {x: 13, y: 17}
    ],
    "treeQuiz9": [
        {x: 12, y: 24}
    ],
    "treeQuiz10": [
        {x: 12, y: 31}
    ],
    "treeQuiz11": [
        {x: 13, y: 37}
    ],
    "treeQuiz12": [
        {x: 11, y: 44}
    ]
};

// Funktion zum Löschen der Koordinaten aus den Layern
function deleteCoordinatesFromLayers(quizAreaName: string) {
    const removableTilesCoords = removableTilesCoordinates[quizAreaName];
    const removableCollisionCoords = removableCollisionCoordinates[quizAreaName];
    const areas = areasToDelete[quizAreaName];
    const treesCoords = treesCoordinates[quizAreaName];

    // Lösche aus removableTiles Layer
    if (removableTilesCoords) {
        removableTilesCoords.forEach(coord => {
            WA.room.setTiles([
                {
                    x: coord.x,
                    y: coord.y,
                    tile: null,
                    layer: "removableTiles"
                }
            ]);
        });
    }
    
    // Lösche aus removableCollision Layer
    if (removableCollisionCoords) {
        removableCollisionCoords.forEach(coord => {
            WA.room.setTiles([
                {
                    x: coord.x,
                    y: coord.y,
                    tile: null,
                    layer: "removableCollision"
                }
            ]);
        });
    }

    if (treesCoordinates) {
        treesCoords.forEach(coord => {
            WA.room.setTiles([
                {
                    x: coord.x,
                    y: coord.y,
                    tile: null,
                    layer: "above/above3"
                }
            ]);
        });
    }
    // Lösche Areas
    if (areas) {
        areas.forEach(areaName => {
            try {
                WA.room.area.delete(areaName);
                console.log(`Area ${areaName} deleted successfully`);
            } catch (error) {
                console.warn(`Could not delete area ${areaName}:`, error);
            }
        });
    }
}
// Funktion für Quiz-Area Setup
function setupQuizArea(quizAreaName: string, linkNumber: number) {
    WA.room.area.onEnter(quizAreaName).subscribe(() => {
        try {
            // Hole den Link über die State-Variable oder direkt aus der Konfiguration
            const linkUrls: { [key: number]: string } = {
                1: "https://learningapps.org/watch?v=phx2whuyj25", //done
                2: "https://learningapps.org/watch?v=p0dnv1f2325", //done
                3: "https://learningapps.org/watch?v=pe2qe2ku325", //done
                4: "https://learningapps.org/watch?v=pqcfvsh2t25", //done
                5: "https://learningapps.org/watch?v=pzacuzu1t25", //done
                6: "https://learningapps.org/watch?v=pf7do7ypc25", //done
                7: "https://learningapps.org/watch?v=pha3a1ybj25", //done
                8: "https://learningapps.org/watch?v=paixhpuhk25", //done
                9: "https://learningapps.org/watch?v=pg39wfgmk25", //done
                10: "https://learningapps.org/watch?v=pw3pfjuwt25", //done
                11: "https://learningapps.org/watch?v=p0xo6bwxc25", //done
                12: "https://learningapps.org/watch?v=p1tkf5r9525"  //done
            };
            
            const linkUrl = linkUrls[linkNumber];
            
            if (linkUrl) {
                // Öffne den Link
                WA.nav.openTab(linkUrl);
                
                // Event Listener für das Schließen der Seite
                const handleVisibilityChange = () => {
                    if (document.visibilityState === 'visible') {
                        // Seite ist wieder aktiv - externe Seite vom Link wurde wahrscheinlich geschlossen
                        deleteCoordinatesFromLayers(quizAreaName);
                        
                        // Event Listener entfernen
                        document.removeEventListener('visibilitychange', handleVisibilityChange);
                    }
                };
                
                document.addEventListener('visibilitychange', handleVisibilityChange);
            }
        } catch (error) {
            console.warn(`Could not open link for area ${quizAreaName}:`, error);
        }
    });
}
/*
// Funktion für die Dialoglogik eines einzelnen Objekts
function setupObjectDialogue(character: CharacterName) {
    let dialogueShown = false;

    // Zurücksetzen des Zustands wenn Spieler den Layer verlässt
    WA.room.onLeaveLayer(character).subscribe(() => {
        dialogueShown = false;
    });

    WA.room.area.onEnter(character).subscribe(() => {
        WA.chat.open();
        
        if (!dialogueShown) {
            dialogData[character].forEach(message => {
                WA.chat.sendChatMessage(message.text, {
                    scope: 'local',
                    author: message.author
                });
            });
            
            dialogueShown = true;
        }
    });

    WA.room.area.onLeave(character).subscribe(() => {
        WA.chat.close();
    });
}*/

WA.onInit().then(() => {
    /*
    // Liste aller Objekte im Garten mit Dialogen
    const gardenObjects: CharacterName[] = [
        "beginning"
    ];

    // Dialoglogik für jedes Objekt einrichten
    gardenObjects.forEach(object => {
        if (dialogData[object]) {
            setupObjectDialogue(object);
        } else {
            console.warn(`Dialog data missing for object: ${object}`);
        }
    });
    */
    // Quiz-Areas einrichten
    for (let i = 1; i <= 12; i++) {
        setupQuizArea(`treeQuiz${i}`, i);
    }
});

export {};
