import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 获取当前文件所在目录
const here = path.dirname(fileURLToPath(import.meta.url));
// 获取要执行的脚本路径
const script = path.join(here, '../examples/test-server.mjs');
// 使用 spawn 启动子进程执行脚本，相当于在命令行中执行 `node ../examples/test-server.mjs`
// stdio: ['ignore', 'pipe', 'pipe'] 表示子进程的标准输入被忽略，标准输出和标准错误输出被管道化，可以在父进程中读取
const child = spawn(process.execPath, [script], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe']
});

let stopping = false;

function stopChild(signal: NodeJS.Signals): void {
    if (stopping) return;
    stopping = true;
    console.log(`parent received ${signal}, stopping child`);
    child.kill(signal);
}

console.log(`started child pid=${child.pid}`);
// 监听子进程的标准输出和标准错误输出，将输出内容打印到父进程的控制台，并在前面加上标识符 [out] 或 [err]，以区分输出来源
child.stdout.on("data", (chunk: Buffer) => process.stdout.write(`[out] ${chunk}`));
child.stderr.on("data", (chunk: Buffer) => process.stderr.write(`[err] ${chunk}`));
child.on("error", (error) => console.error("spawn failed:", error.message));
child.on("exit", (code, signal) => console.log(`child exited: code=${code}, signal=${signal}`));

// 监听 Ctrl+C (SIGINT) ，当接收到这些信号时，调用 stopChild 函数停止子进程
process.once("SIGINT", () => stopChild("SIGINT"));
// 监听终止信号 (SIGTERM)，当接收到该信号时，调用 stopChild 函数停止子进程
process.once("SIGTERM", () => stopChild("SIGTERM"));
