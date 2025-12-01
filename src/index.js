const pingCheck = require('./ping');

async function main() {
    console.log("--- Starting Ping Test ---");

    // ลอง Ping 2 ตัว: Google (ควรผ่าน) และ IP มั่ว (ควรไม่ผ่าน)
    const targets = ["8.8.8.8", "192.0.2.1"];

    for (const ip of targets) {
        process.stdout.write(`Pinging ${ip}... `);
        const result = await pingCheck(ip);
        
        const icon = result.status ? "✅" : "❌";
        console.log(`-> ${icon} ${result.message}`);
    }
}

main();