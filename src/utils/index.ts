import amqp from "amqplib";
import { queueName } from "../constants.js";

async function connectToRabbitMQ() {
    try {
        const connectionURI = "amqp://admin:admin@localhost:5672";
        const connection = await amqp.connect(connectionURI);
        const channel = await connection.createChannel();
        return { connection, channel };
    } 
    catch (error) {
        console.error("Error connecting to RabbitMQ:", error);
        throw error;
    }
}

export { connectToRabbitMQ };