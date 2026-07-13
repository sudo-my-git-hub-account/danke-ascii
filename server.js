const http = require('http');

/*
const dankeArt = `
  ____    _    _   _ _  _______      ___  _     _____     _______ ____  
 |  _ \\  / \\  | \\ | | |/ / ____|    / _ \\| |   |_ _\\ \\   / / ____|  _ \\ 
 | | | |/ _ \\ |  \\| | ' /|  _|     | | | | |    | | \\ \\ / /|  _| | |_) |
 | |_| / ___ \\| |\\  | . \\| |___    | |_| | |___ | |  \\ V / | |___|  _ < 
 |____/_/   \\_\\_| \\_|_|\\_\\_____|    \\___/|_____|___|  \\_/  |_____|_| \\_\\
`;
*/

const dankeArt = `
 _   _    _    ____  ____ __   __
| | | |  / \\  |  _ \\|  _ \\ \\ / /
| |_| | / _ \\ | |_) | |_) \\ V / 
|  _  |/ ___ \\|  __/|  __/  | |  
|_| |_/_/   \\_\\_|   |_|     |_|  

 ____  ___ ____ _____ _   _ ____    _  __   __
| __ )|_ _|  _ \\_   _| | | |  _ \\  / \\ \\ \\ / /
|  _ \\ | || |_) || | | |_| | | | |/ _ \\ \\ V / 
| |_) || ||  _ < | | |  _  | |_| / ___ \\ | |  
|____/___|_| \\_\\|_| |_| |_|____/_/   \\_\\_|_|  
`;

const colors = [31, 32, 33, 34, 35, 36, 37];

const server = http.createServer((req, res) => {
	res.writeHead(200, { 
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'Content-Encoding': 'identity', // WICHTIG: Verhindert, dass Render den Stream mit Gzip puffert
        'X-Accel-Buffering': 'no'        // Deaktiviert die Pufferung in vorgestellten Proxy-Servern
    });

    let i = 0;
    res.write('\x1b[?25l'); 

    const timer = setInterval(() => {
        const colorCode = colors[i % colors.length];
        // Zentrierung des Herzens auf den neuen, breiteren Text angepasst
        const heart = i % 2 === 0 ? "            ( ♥ )            " : "           (💛 💙)           ";
        
        const clearScreen = '\x1b[2J\x1b[3J\x1b[H';

        const frame = 
            clearScreen +
            `\x1b[${colorCode}m` +       
            dankeArt +                   
            //`\n${heart}\n` +       
            `\x1b[0m` +                  
            `\n        (Strg+C zum Beenden)\n`;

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
server.listen(PORT, () => console.log(`Server läuft! Teste es mit: curl localhost:${PORT}`));