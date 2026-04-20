const getCodeforces = require("../services/codeforcesService");

async function getProfile(req, res) {
    const { github, leetcode, codeforces } = req.query;
    console.log(req.query);
    console.log("Codeforces value:", codeforces);
    try {
        const result = {};

        if (github) {
            const getGithub = require("../services/githubService");
            result.github = await getGithub(github);
        }

        if (leetcode) {
            const getLeetcode = require("../services/leetcodeService");
            result.leetcode = await getLeetcode(leetcode);
        }

        if (codeforces && codeforces.trim()) {
            console.log("CALLING CF WITH:", codeforces);

            result.codeforces = await getCodeforces(codeforces.trim());
        }

        console.log("RESULT KEYS:", Object.keys(result.codeforces || {}));
        console.log("RESULT SIZE:", JSON.stringify(result).length);

        res.json(result);

    } catch (error) {
        console.error("Profile error:", error);
        res.status(500).json({ error: "Failed to fetch profile" });
    }
}

module.exports = getProfile;