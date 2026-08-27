import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

type PackageJson = {
    name?: string;
}

export interface ProjectInfo {
    cwd:  string;
    name: string | undefined;
    isNodeProject: boolean;
    packageManager: 'pnpm' | 'npm' | 'yarn' | 'unknown';
}

/**
 * 判断文件是否存在
 * @param filePath 文件路径
 * @returns Promise<boolean> 文件是否存在
 */
async function exists(filePath: string): Promise<boolean> {
    try {
        await access(filePath);
        return true;
    } catch {
        return false;
    }
}

/**
 * 检测项目类型
 * @param cwd 当前工作目录
 * @returns Promise<ProjectInfo> 项目信息对象
 */
export async function detectProject(cwd: string): Promise<ProjectInfo> {
    const packagePath = path.join(cwd, 'package.json');
    const isNodeProject = await exists(packagePath);
    let name: string | undefined;

    if (isNodeProject) {
        try {
            name = (JSON.parse(await readFile(packagePath, 'utf8')) as PackageJson).name;
        } catch(error) {
            throw new Error(`Cannot read ${packagePath}: ${error}`);
        }
    }

    const packageManager = (await exists(path.join(cwd, "pnpm-lock.yaml")))
        ? 'pnpm'
        : (await exists(path.join(cwd, "package-lock.json")))
            ? 'npm'
            : (await exists(path.join(cwd, "yarn.lock")))
                ? 'yarn'
                : 'unknown';

    return {
        cwd, name, isNodeProject, packageManager
    }
}
