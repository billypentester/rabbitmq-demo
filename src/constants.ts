const connectionURI = "amqp://admin:admin@localhost:5672";

const exchangeName = "exactMatchExchange";
const exchangeType = "direct";

const isPersistent = false;

const routingKey = "logs-info"; // in case of topic use something like "logs.*" or "logs.#"
const queueName = "logs";


export { connectionURI, exchangeName, exchangeType, isPersistent, routingKey, queueName };