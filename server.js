const http = require('http');

const dankeArt = `
  ____    _    _   _  _  __ _____ 
 |  _ \\  / \\  | \\ | || |/ /| ____|
 | | | |/ _ \\ |  \\| || ' / |  _|  
 | |_| / ___ \\| |\\  || . \\ | |___ 
 |____/_/   \\_\\_| \\_||_|\\_\\|_____|
`;

const colors = [31, 32, 33, 34, 35, 36, 37];

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    let i = 0;
    
    // Wir verstecken den Cursor am Anfang (\x1b[?25l), das sieht sauberer aus
    res.write('\x1b[?25l');

    const timer = setInterval(() => {
        const colorCode = colors[i % colors.length];
        const heart = i % 2 === 0 ? "  ( ♥ )  " : " (💛 💙)";
        
        // DER VERBESSERTE ZAUBER-CODE:
        // \x1b[2J  = Lösche sichtbaren Bildschirm
        // \x1b[3J  = Lösche den Scrollback-Buffer (Verlauf) <-- DAS IST NEU
        // \x1b[H   = Setze Cursor nach oben links (Home)
        const clearScreen = '\x1b[2J\x1b[3J\x1b[H';

        const frame = 
            clearScreen +
            `\x1b[${colorCode}m` +       
            dankeArt +                   
            `\n      ${heart}\n` +       
            `\x1b[0m` +                  
            `\n(Strg+C zum Beenden)\n`;

        if (!res.write(frame)) {
            clearInterval(timer);
            res.end();
        }
        i++;
    }, 200);

    // Wenn der User abbricht, versuchen wir den Cursor wieder einzuschalten (\x1b[?25h)
    req.on('close', () => {
        clearInterval(timer);
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Server läuft auf Port ${PORT}`));