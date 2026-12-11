import fs from 'fs/promises';

// Ek function jo file mein data likhega
async function writeData() {
    try {
        // Yeh 'user-log.txt' file banayega aur andar yeh text likhega
        await fs.writeFile('user-log.txt', 'User Niyati logged in at 10:00 AM');
        console.log("File successfully likh di gayi!");
        
        // Ab usi file ko read karenge
        const data = await fs.readFile('user-log.txt', 'utf-8');
        console.log("File ka content:", data);
    } catch (error) {
        console.log("Error:", error);
    }
}

writeData();