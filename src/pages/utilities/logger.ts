
export class Logger{

    static log(level: "INFO" | "WARN" | "ERROR", label: string, value?: unknown): void {
        const timestamp = new Date().toISOString();

        //omit the colon if the value's empty
        const logMessage = value !== undefined && value !== null
            ? `${label}: ${value}`
            : label;

        console.log(`[${timestamp}] [${level}] ${logMessage}`);
    }

    static info(label: string, value?: unknown): void {
        this.log("INFO", label, value);
    }

    static warn(label: string, value?: unknown): void {
        this.log("WARN", label, value);
    }

    static error(label: string, value?: unknown): void {
        this.log("ERROR", label, value);
    }

}