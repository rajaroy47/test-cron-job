import express from "express";

const app = express();

const PORT = process.env.PORT || 10000;

// ============================================================
// HEALTH CHECK
// ============================================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Render server is running 🚀",
        time: new Date().toISOString()
    });
});


// ============================================================
// AUTOMATIC CRON ENDPOINT
// ============================================================

app.get("/cron-test", async (req, res) => {

    console.log("");
    console.log("========================================");
    console.log("⏰ AUTOMATIC CRON TRIGGERED");
    console.log("========================================");
    console.log("Time:", new Date().toISOString());


    // IMPORTANT:
    // Send response immediately.
    // cron-job.org doesn't need to wait for your work.

    res.status(200).json({
        success: true,
        message: "Cron triggered automatically 🚀",
        time: new Date().toISOString()
    });


    // ========================================================
    // YOUR AUTOMATED TASK
    // ========================================================

    try {

        console.log("🤖 Running automated task...");

        // Simulate your actual work
        await runAutomatedTask();

        console.log("✅ Automated task completed");

    } catch (error) {

        console.error(
            "❌ Automated task failed:",
            error
        );

    }

});


// ============================================================
// AUTOMATED TASK
// ============================================================

async function runAutomatedTask() {

    console.log("🎬 Starting automated process...");

    // Simulate 10 seconds of work
    await new Promise(resolve => {
        setTimeout(resolve, 2000);
        // setInterval(resolve, 10000)
    });

    console.log("🎉 Process finished!");

}


// ============================================================
// START SERVER
// ============================================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("");
    console.log("========================================");
    console.log("🚀 SERVER STARTED");
    console.log("========================================");
    console.log("PORT:", PORT);
    console.log("========================================");
    console.log("");

});