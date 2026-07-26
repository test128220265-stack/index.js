module.exports = async (req, res) => {
  if (req.method === 'POST') {
    const events = req.body.events;
    
    if (events && events.length > 0) {
      for (const event of events) {
        if (event.type === 'message' && event.message.type === 'text') {
          const userMessage = event.message.text;
          const replyToken = event.replyToken;

          await fetch('https://api.line.me/v2/bot/message/reply', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ys0ZpnEy6H0vRwrYD6zRFWtgyGhdI2/J+GrlFejSIU4OdfF07247hJCLbyzbWf9Flvq0v6gdRMsYwQJd9n0Qtjer3SYKeKEhqPL721NaMdzgcPYgSKWhW9zYXTc3gAMqaAWfDwS5A/PBeFulLCgVuwdB04t89/1O/w1cDnyilFU=`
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
