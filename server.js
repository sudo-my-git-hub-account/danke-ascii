const http = require('http');

const dankeArt = `
  ____    _    _   _ _  __   ___  _     _____     _______ ____  
 |  _ \\  / \\  | \\ | | |/ /  / _ \\| |   |_ _\\ \\   / / ____|  _ \\ 
 | | | |/ _ \\ |  \\| | ' /  | | | | |    | | \\ \\ / /|  _| | |_) |
 | |_| / ___ \\| |\\  | . \\  | |_| | |___ | |  \\ V / | |___|  _ < 
 |____/_/   \\_\\_| \\_|_|\\_\\  \\___/|_____|___|  \\_/  |_____|_| \\_\\
`;

const colors = [31, 32, 33, 34, 35, 36, 37];

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    let i = 0;
    
    // Versteckt den Cursor (\x1b[?25l)
    res.write('\x1b[?25l');

    const timer = setInterval(() => {
        const colorCode = colors[i % colors.length];
        const heart = i % 2 === 0 ? "       ( ♥ )       " : "      (💛 💙)      ";
        
        // \x1b[2J = Bildschirm löschen, \x1b[3J = Scrollback löschen, \x1b[H = Cursor nach oben
        const clearScreen = '\x1b[2J\x1b[3J\x1b[H';

        const frame = 
            clearScreen +
            `\x1b[${colorCode}m` +       
            dankeArt +                   
            `\n${heart}\n` +       
            `\x1b[0m` +                  
            `\n   (Strg+C zum Beenden)\n`;

        if (!res.write(frame)) {
            clearInterval(timer);
            res.end();
        }
        i++;
    }, 200);

    req.on('close', () => {
        clearInterval(timer);
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Server läuft auf Port ${PORT}. Nutze 'curl localhost:${PORT}' im Terminal.`));