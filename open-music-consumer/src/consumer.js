require('dotenv').config();
const amqp = require('amqplib');
const PlaylistsService = require('./PlaylistsService');
const MailSender = require('./MailSender');

const playlistsService = new PlaylistsService();
const mailSender = new MailSender();

const init = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_SERVER);
  const channel = await connection.createChannel();

  await channel.assertQueue('export:playlists', {
    durable: true,
  });

  channel.consume('export:playlists', async (message) => {
    try {
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());

      console.log(`Exporting playlist ${playlistId} to ${targetEmail}`);

      const playlist = await playlistsService.getPlaylistWithSongs(playlistId);

      const result = await mailSender.sendEmail(
        targetEmail,
        'Export Playlist',
        JSON.stringify({ playlist })
      );

      console.log('Email sent:', result);
      channel.ack(message);
    } catch (error) {
      console.error('Error processing message:', error);
      channel.ack(message);
    }
  });
};

init()
  .then(() => {
    console.log('Consumer started and waiting for messages...');
  })
  .catch((error) => {
    console.error('Failed to start consumer:', error);
    process.exit(1);
  });
