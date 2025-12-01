const pingCheck = require('./ping');
const httpCheck = require('./http');
const serviceCheck = require('./service');

async function main() {
    console.log("==========================================");
    console.log("      MONITORING AGENT (Windows)          ");
    console.log("==========================================");

    // 1. Ping Test
    console.log("\n[1] Checking Network (Ping)...");
    const ipTargets = ["8.8.8.8", "1.1.1.1"];
    for (const ip of ipTargets) {
        process.stdout.write(`    Target: ${ip} ... `);
        const result = await pingCheck(ip);
        console.log(`${result.status ? "OK" : "FAIL"} (${result.message})`);
    }

    // 2. HTTP Test
    console.log("\n[2] Checking Web Server (HTTP)...");
    const webTargets = ["https://www.google.com"];
    for (const url of webTargets) {
        process.stdout.write(`    Target: ${url} ... `);
        const result = await httpCheck(url);
        console.log(`${result.status ? "OK" : "FAIL"} (${result.latency}ms)`);
    }

    // 3. Service Test
    console.log("\n[3] Checking Windows Services...");
    // explorer.exe = taskbar, notepad.exe
    const services = ["explorer.exe", "notepad.exe", "unknown_app.exe"];
    for (const svc of services) {
        process.stdout.write(`    Target: ${svc} ... `);
        const result = await serviceCheck(svc);
        console.log(`${result.status ? "OK" : "FAIL"} (${result.message})`);
    }
}

// ส่วนสำคัญ: สั่งให้รอ User กดปุ่มก่อนปิดโปรแกรม
main().then(() => {
    console.log("\n==========================================");
    console.log("   Job Done. Press any key to exit...     ");
    console.log("==========================================");
    
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', process.exit.bind(process, 0));
});