import fs from "fs";

export function readFile(path: string) {

    if (!fs.existsSync(path)) {
        fs.writeFileSync(path, "[]");
    }

    const content = fs.readFileSync(path, "utf-8");

    return JSON.parse(content);
}

export function writeFile(
    path: string,
    data: any
) {
    fs.writeFileSync(
        path,
        JSON.stringify(data, null, 2)
    );
}

