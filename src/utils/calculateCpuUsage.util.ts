import type { ICpuMetrics } from "../interfaces/cpuMetrics.interface.js"

export function calculateCpuUsagePercentage(oldCpuUsageMetrics: ICpuMetrics, newCpuUsageMetrics: ICpuMetrics): number {
    const oldCpuUsage: number = Object.values(oldCpuUsageMetrics.times).reduce((accumulator: number, eachCoreTime: number) => accumulator + eachCoreTime)
    const newCpuUsage: number = Object.values(newCpuUsageMetrics.times).reduce((accumulator: number, eachCoreTime: number) => accumulator + eachCoreTime)
 
    const idleCpuTime: number = newCpuUsageMetrics.times.idle - oldCpuUsageMetrics.times.idle
    const totalCpuTime: number = newCpuUsage - oldCpuUsage
    const usedCpuTime = totalCpuTime - idleCpuTime
    return  Number(((100 * usedCpuTime) / totalCpuTime).toFixed(1))

}