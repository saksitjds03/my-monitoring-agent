const { exec } = require('child_process');

// ฟังก์ชัน Ping IP (ส่งค่ากลับเป็น Promise)
function pingCheck(ip) {
    return new Promise((resolve) => {
        // คำสั่ง Windows: ping -n 1 (1 ครั้ง) -w 2000 (รอ 2 วิ)
        const command = `ping -n 1 -w 2000 ${ip}`;

        exec(command, { encoding: 'utf8' }, (error, stdout, stderr) => {
            // เช็คว่ามีคำว่า TTL= หรือไม่ (ใช้ได้ทุกภาษา)
            const isOnline = stdout.toLowerCase().includes("ttl=");

            resolve({
                target: ip,
                status: isOnline,
                message: isOnline ? "Online" : "Offline / Timeout"
            });
        });
    });
}

module.exports = pingCheck;