import SftpClient from 'ssh2-sftp-client';
import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const config = {
	host: process.env.SFTP_HOST,
	port: process.env.SFTP_PORT || 22,
	username: process.env.SFTP_USERNAME,
	// Choose one auth method:
	password: process.env.SFTP_PASSWORD
	// privateKey: await fs.readFile(process.env.SFTP_PRIVATE_KEY_PATH)
};

const REMOTE_PATH = process.env.SFTP_REMOTE_PATH;
const LOCAL_BUILD = process.env.SFTP_LOCAL_BUILD_PATH;
// const LOCAL_API = process.env.SFTP_LOCAL_API_PATH;
const BACKUP_DIR = '../backups';
const MAX_BACKUPS = 10; // Keep last 5 backups

const BACKUP_ENABLED = false;
const BACKUP_CLEANUP_ENABLED = false;

async function createBackup(sftp) {
	const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
	const backupPath = path.join(BACKUP_DIR, `backup-${timestamp}`);

	await fs.mkdir(backupPath, { recursive: true });

	console.log('📦 Creating backup of current site...');
	await sftp.downloadDir(REMOTE_PATH, backupPath);
	console.log(`✅ Backup saved to ${backupPath}`);

	return backupPath;
}

async function cleanOldBackups() {
	const backups = await fs.readdir(BACKUP_DIR);
	const sortedBackups = backups
		.filter((name) => name.startsWith('backup-'))
		.sort()
		.reverse();

	// Delete old backups beyond MAX_BACKUPS
	for (let i = MAX_BACKUPS; i < sortedBackups.length; i++) {
		const oldBackup = path.join(BACKUP_DIR, sortedBackups[i]);
		await fs.rm(oldBackup, { recursive: true });
		console.log(`🗑️  Deleted old backup: ${sortedBackups[i]}`);
	}
}

async function deploy() {
	const sftp = new SftpClient();

	try {
		console.log('🔌 Connecting to server...');
		await sftp.connect(config);
		console.log('✅ Connected');

		// Create backup
		if (BACKUP_ENABLED) await createBackup(sftp);

		// Deploy new version
		console.log('🚀 Uploading new build...');
		await sftp.uploadDir(LOCAL_BUILD, REMOTE_PATH);
		// console.log('🚀 Uploading current API...');
		// await sftp.uploadDir(LOCAL_API, `${REMOTE_PATH}api/`);
		console.log('✅ Deploy complete!');

		// Cleanup old backups
		if (BACKUP_CLEANUP_ENABLED) await cleanOldBackups();
	} catch (error) {
		console.error('❌ Deployment failed:', error.message);
		process.exit(1);
	} finally {
		await sftp.end();
	}
}

deploy();
