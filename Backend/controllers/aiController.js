
import openRouter from "../Config/openRouter.js";

const askAi = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== "string") {
            return res.status(400).json({
                message: "Please provide a valid prompt"
            });
        }

        const response = await openRouter.chat.completions.create({
            model: "nvidia/nemotron-3-ultra-550b-a55b:free",
            messages: [
                {
                    role: "user",
                    content: prompt.trim()
                }
            ],
            max_tokens: 1000
        });

        const answer = response.choices[0].message.content;

        return res.status(200).json({ answer });

    } catch (error) {
        console.error("AI Error:", error);

        return res.status(500).json({
            message: "AI service failed"
        });
    }
};

export { askAi };
