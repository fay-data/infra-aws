const { SQSClient, SendMessageCommand } = require("@aws-sdk/client-sqs");

const sqs = new SQSClient({});

exports.handler = async (event) => {
  console.log("Evénement reçu :", JSON.stringify(event, null, 2));

  const bucket = event.detail.bucket.name;
  const fileName = event.detail.object.key;

  await sqs.send(
    new SendMessageCommand({
      QueueUrl: process.env.QUEUE_URL,
      MessageBody: JSON.stringify({
        message: "Nouveau fichier uploadé via EventBridge",
        bucket: bucket,
        fileName: fileName,
      }),
    })
  );

  return {
    statusCode: 200,
    body: "Message envoyé dans SQS via EventBridge",
  };
};