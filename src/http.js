const axios = require('axios');

async function httpCheck(url) {
    const start = Date.now();
    try {
        // ยิง Request (Timeout 5 วินาที)
        const response = await axios.get(url, { timeout: 5000 });
        const duration = Date.now() - start;

        return {
            target: url,
            status: true,
            message: `Status ${response.status}`,
            latency: duration
        };
    } catch (error) {
        const duration = Date.now() - start;
        let msg = "Error";
        
        // แยกแยะ Error ให้ชัดเจน
        if (error.response) {
            msg = `Status ${error.response.status}`; // Server ตอบแต่เป็น Error (เช่น 404)
        } else if (error.code === 'ECONNABORTED') {
            msg = "Timeout"; // รอนานเกิน
        } else {
            msg = "Connection Failed"; // ต่อเน็ตไม่ได้ / DNS ผิด
        }

        return {
            target: url,
            status: false,
            message: msg,
            latency: duration
        };
    }
}

module.exports = httpCheck;