// Nom de fichier avec une majuscule (car on va créer une classe) et correspond au nom dela classe.

export class Message 
{

    constructor() {
        this.message = "";
    }

    changerMessage(nouveauMessage) {
        this.message = nouveauMessage;
    }
}