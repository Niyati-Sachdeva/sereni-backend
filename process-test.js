// process global hai, isliye import nahi karna padta

// 1. Node.js ka version check karna
console.log("Node Version:", process.version);

// 2. Current working directory (tum abhi kis folder mein ho)
console.log("Current Folder:", process.cwd());

// 3. Environment variable check karna
// Hum PORT set nahi kar rahe, isliye fallback (3000) use hoga
const PORT = process.env.PORT || 3000;
console.log("Server Port:", PORT);