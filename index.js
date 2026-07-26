module.exports = async (req, res) => {
  // เช็คว่าเป็น POST request จาก LINE หรือไม่
  if (req.method === 'POST') {
    const events = req.body.events;
    
    if (events && events.length > 0) {
      for (const event of events) {
        if (event.type === 'message' && event.message.type === 'text') {
          const userMessage = event.message.text;
          const replyToken = event.replyToken;

          // ฟังก์ชันตอบกลับข้อความ
          await fetch('https://api.line.me/v2/bot/message/reply', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ใส่_Channel_Access_Token_ของคุณตรงนี้`
            },
            body: JSON.stringify({
              replyToken: replyToken,
              messages: [{ type: 'text', text: `คุณพิมพ์ว่า: ${userMessage}` }]
            })
          });
        }
      }
    }
    
    return res.status(200).json({ status: 'success' });
  }

  res.status(200).send('LINE Bot is running!');
};
