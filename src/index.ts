import { parseArgs } from './args.js';
import { detectProject } from './detect-project.js';

const args = parseArgs(process.argv);

if(args.command === 'status') {
    console.log({
        command: args.command,
        debug: args.debug,
        cwd: process.cwd(),
        platform: process.platform,
        pid: process.pid,
    })
} else if (args.command === 'detect') {
    console.table(await detectProject(process.cwd()));
} else {
    console.log('Usage: pnpm dec -- <status|detect> [--debug]');
    process.exit(1);
}
