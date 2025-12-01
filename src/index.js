const pingCheck = require('./ping');
const httpCheck = require('./http'); // <-- เพิ่มบรรทัดนี้

async function main() {
    console.log("=== Monitoring Agent Test ===");

    // 1. Test Ping
    console.log("\n--- 1. Ping Test ---");
    const ipTargets = ["8.8.8.8", "192.0.2.1"];
    for (const ip of ipTargets) {
        process.stdout.write(`Pinging ${ip}... `);
        const result = await pingCheck(ip);
        console.log(`-> ${result.status ? "✅" : "❌"} ${result.message}`);
    }

    // 2. Test HTTP (ของใหม่)
    console.log("\n--- 2. HTTP Test ---");
    const webTargets = ["https://www.google.com", "https://site-mou-mou.com"];
    for (const url of webTargets) {
        process.stdout.write(`Checking ${url}... `);
        const result = await httpCheck(url);
        console.log(`-> ${result.status ? "✅" : "❌"} (${result.latency}ms) ${result.message}`);
    }
}

main();