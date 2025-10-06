import { connectToRabbitMQ } from "./utils/index.js";
import { exchangeName, exchangeType, isPersistent, routingKey, queueName } from "./constants.js";

async function prepareSystem() {

  const queueName = "logs";

  const { channel } = await connectToRabbitMQ();
  
  await channel.assertExchange(exchangeName, exchangeType, { durable: isPersistent });
  await channel.assertQueue(queueName, { durable: isPersistent });
  await channel.bindQueue(queueName, exchangeName, routingKey);

  return { channel, queueName, exchangeName };

}

async function sendMessage() {

  const { channel, exchangeName, queueName } = await prepareSystem();

  const publishKey = process.argv[2] || "logs.info";
  const message = process.argv[3] || ">>>> ERROR: Something went wrong! <<<<";

  channel.publish(exchangeName, publishKey, Buffer.from(message));

  console.log(`
    [✔️] Sent
    Exchange: ${exchangeName}
    Queue: ${queueName}
    Routing Key: ${publishKey}
    Message: ${message}
  `);

  setTimeout(() => {
    channel.close();
    process.exit(0);
  }, 500);

}

sendMessage();
