import os from 'node:os';
const SAMPLE_INTERVAL_TIME = 5000;
function monitorCpuUsage() {
    // The basic idea of this function is to capture the cpu stats in every 5 secs and compare it with the data captured above
    let oldCpuUsageMetrics = os.cpus();
    //Captures new data every 1 sec
    setInterval(() => {
        let newCpuUsageMetrics = os.cpus();
        const data = newCpuUsageMetrics.map((core, i) => {
            // This basically takes each core and calls a helper function to calculate the difference in time
            if (!newCpuUsageMetrics[i] || !oldCpuUsageMetrics[i]) {
                console.warn(`Unable to get metrics of core ${i}`);
                return;
            }
            return {
                coreNumber: i,
                usage: calculateCpuTimeDifference(oldCpuUsageMetrics[i], newCpuUsageMetrics[i])
            };
        });
        console.table(data);
        oldCpuUsageMetrics = newCpuUsageMetrics;
    }, SAMPLE_INTERVAL_TIME);
}
// Captures data every one-second   
monitorCpuUsage();
function calculateCpuTimeDifference(oldCpuUsageMetrics, newCpuUsageMetrics) {
    const oldCpuUsage = Object.values(oldCpuUsageMetrics.times).reduce((accumulator, eachCoreTime) => accumulator + eachCoreTime);
    const newCpuUsage = Object.values(newCpuUsageMetrics.times).reduce((accumulator, eachCoreTime) => accumulator + eachCoreTime);
    const idleCpuTime = newCpuUsageMetrics.times.idle - oldCpuUsageMetrics.times.idle;
    const totalCpuTime = newCpuUsage - oldCpuUsage;
    const usedCpuTime = totalCpuTime - idleCpuTime;
    return Number(((100 * usedCpuTime) / totalCpuTime).toFixed(1));
}
//# sourceMappingURL=index.js.map