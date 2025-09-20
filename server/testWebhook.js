import express from 'express';

const app = express();

// Test webhook endpoint
app.post('/test-webhook', express.json(), (req, res) => {
  console.log('🔔 Webhook Test Received:');
  console.log('Headers:', req.headers);
  console.log('Body:', JSON.stringify(req.body, null, 2));
  
  res.json({ received: true, message: 'Test webhook received successfully' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🧪 Webhook test server running on http://localhost:${PORT}`);
  console.log('Send POST request to http://localhost:3001/test-webhook to test');
});

// Test Stripe webhook simulation
const testStripeWebhook = () => {
  const testEvent = {
    type: 'checkout.session.completed',
    data: {
      object: {
        id: 'cs_test_123456',
        payment_intent: 'pi_test_123456',
        payment_status: 'paid',
        metadata: {
          orderId: '68cdb90860ff362218158d61',
          userId: 'test_user_123'
        }
      }
    }
  };
  
  console.log('\n🎯 Test Stripe Event:');
  console.log(JSON.stringify(testEvent, null, 2));
  console.log('\nThis would trigger the webhook handler to:');
  console.log('1. Mark order as paid');
  console.log('2. Update status to "Payment Completed"');
  console.log('3. Clear user cart');
};

setTimeout(testStripeWebhook, 2000);
