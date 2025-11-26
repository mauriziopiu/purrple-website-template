import SftpClient from 'ssh2-sftp-client';
import dotenv from 'dotenv';

dotenv.config();

const config = {
	host: process.env.SFTP_HOST,
	port: process.env.SFTP_PORT || 22,
	username: process.env.SFTP_USERNAME,
	// Choose one auth method:
	// password: process.env.SFTP_PASSWORD
	privateKey: await fs.readFile(process.env.SFTP_PRIVATE_KEY_PATH)
};

const REMOTE_PATH = process.env.SFTP_REMOTE_PATH;

async function rollback(backupName) {
	const sftp = new SftpClient();
	const backupPath = `../backups/${backupName}`;

	try {
		console.log('🔌 Connecting to server...');
		await sftp.connect(config);
		console.log('✅ Connected');

		console.log(`⏮️  Rolling back to ${backupName}...`);
		await sftp.uploadDir(backupPath, REMOTE_PATH);
		console.log('✅ Rollback complete');
	} catch (error) {
		console.error('❌ Deployment failed:', error.message);
		process.exit(1);
	} finally {
		await sftp.end();
	}
}

// Usage: node rollback.js backup-2024-01-15T10-30-00-000Z
rollback(process.argv[2]);
