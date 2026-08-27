let count = 0;

console.log('test server started');

const timer = setInterval(() => {
    count += 1;

    console.log(`tick ${count}`);

    if (count % 3 === 0) console.error(`simulated warning ${count}`);
}, 500);

for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
        clearInterval(timer);
        console.log(`received ${signal}, shutting down`);
        process.exit(0);
    })
}
