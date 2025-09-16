export interface ICpuMetrics {
    model : string,
    speed: number,
    times: ICpuTime
}

export interface ICpuData {
    coreNumber: number,
    usage: number
}

interface ICpuTime {
    user: number,
    nice: number,
    sys: number,
    idle: number,
    irq: number
}