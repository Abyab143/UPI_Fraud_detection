import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import fraud model helper - using Python child process
export async function predictFraud(transactionData) {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [
      path.join(__dirname, "../models/fraudModel.py"),
      JSON.stringify({
        action: "predict",
        data: transactionData,
      }),
    ]);

    let output = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0 && output) {
        try {
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          reject(new Error(`Failed to parse prediction output: ${output}`));
        }
      } else {
        reject(
          new Error(`Python process failed: ${errorOutput || "Unknown error"}`),
        );
      }
    });
  });
}

export async function retrainModelWithFeedback(transactionData, correctLabel) {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [
      path.join(__dirname, "../models/fraudModel.py"),
      JSON.stringify({
        action: "retrain",
        data: transactionData,
        correct_label: correctLabel,
      }),
    ]);

    let output = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0 && output) {
        try {
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          reject(new Error(`Failed to parse retrain output: ${output}`));
        }
      } else {
        reject(
          new Error(
            `Python retrain process failed: ${errorOutput || "Unknown error"}`,
          ),
        );
      }
    });
  });
}

export async function getSampleTransactions() {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [
      path.join(__dirname, "../models/fraudModel.py"),
      JSON.stringify({
        action: "samples",
        n_samples: 5,
      }),
    ]);

    let output = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0 && output) {
        try {
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          reject(new Error(`Failed to parse samples output: ${output}`));
        }
      } else {
        reject(
          new Error(
            `Python samples process failed: ${errorOutput || "Unknown error"}`,
          ),
        );
      }
    });
  });
}
