/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";
import { removableCoordinates } from './removableCoordinates';

console.log('Script started successfully');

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
            message: "Press SPACE to talk to the NPC",
            callback: () => {
                if (!playerInNpcZone) {
                    console.log("Ignored SPACE press: player already left zone");
                    return;
                }

                console.log("SPACE pressed - opening NPC popup");
                currentPopup = WA.ui.openPopup("", "Welcome, traveler. Would you like to know a secret?", []);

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



export {};
