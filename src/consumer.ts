import { connectToRabbitMQ } from "./utils/index.js";
import { exchangeName, exchangeType, isPersistent, routingKey, queueName } from "./constants.js";

async function prepareSystem() {

  const { channel } = await connectToRabbitMQ();
  
  await channel.assertExchange(exchangeName, exchangeType, { durable: isPersistent });
  await channel.assertQueue(queueName, { durable: isPersistent });
  await channel.bindQueue(queueName, exchangeName, routingKey);

  return { channel, queueName, exchangeName };

}

async function receiveMessage() {
    
    const { channel, queueName } = await prepareSystem();
  
    console.log(`[⌛] Waiting for messages in queue: ${queueName}`);
    channel.consume(
        queueName, 
        (msg) => {
            if(!msg) return;
            console.log(`
                [✔️] Received
                Message : ${msg.content.toString()}
                Routing Key : ${msg.fields.routingKey}
                Exchange : ${msg.fields.exchange}
                Delivery Tag : ${msg.fields.deliveryTag}
            `);
        }, 
        { noAck: true }
    );
  
}

receiveMessage();
