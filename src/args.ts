export interface ParseArgs {
    command: string | undefined;
    debug: boolean;
    rest: string[];
}

/**
 * 解析参数
 * @param argv 命令行参数数组
 * @returns 解析后的参数对象
 */
export function parseArgs(argv: string[]): ParseArgs {
    const [, , ...tokens] = argv;
    const debug = tokens.includes('--debug');
    const rest = tokens.filter((token) => token !== '--debug');

    return {
        command: rest[0],
        debug,
        rest: rest.slice(1),
    }
}
