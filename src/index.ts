import os from 'node:os'
import type { ICpuMetrics } from './interfaces/cpuMetrics.interface.js'
import { calculateCpuUsagePercentage } from './utils/calculateCpuUsage.util.js'

const SAMPLE_INTERVAL_TIME = 5000

function monitorCpuUsage(): void {
    // The basic idea of this function is to capture the cpu stats in every 5 secs and compare it with the data captured above
    let oldCpuUsageMetrics: ICpuMetrics[] = os.cpus()
  
    //Captures new data every 5 secs
    setInterval(() => {
        let newCpuUsageMetrics: ICpuMetrics[] = os.cpus()
       
        const data = newCpuUsageMetrics.map((core, i) => {
            // This basically takes each core and calls a helper function to calculate the difference in time
            if(!newCpuUsageMetrics[i] || !oldCpuUsageMetrics[i]) {
                console.warn(`Unable to get metrics of core ${i}`)
                return null
            }
            return {
                coreNumber: i,

                usage: calculateCpuUsagePercentage(oldCpuUsageMetrics[i], newCpuUsageMetrics[i])
            }

        })
        console.table(data)
        oldCpuUsageMetrics = newCpuUsageMetrics
    }, SAMPLE_INTERVAL_TIME)
}
// Captures data every 5 secs  
monitorCpuUsage()


