export interface ICpuMetrics {
    model: string;
    speed: number;
    times: ICpuTime;
}
interface ICpuTime {
    user: number;
    nice: number;
    sys: number;
    idle: number;
    irq: number;
}
export {};
//# sourceMappingURL=cpuMetrics.interface.d.ts.map