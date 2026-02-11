const genAI = require("../config/gemini");

/**
 * Gemini AI utility functions (SDK ใหม่ @google/genai)
 */
const GeminiUtil = {
  /**
   * Get text response from Gemini
   */
  textOnly: async (prompt) => {
    try {
      console.log("======= GEMINI TEXT REQUEST =======");
      console.log("Prompt:", prompt);

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-pro-latest",
        contents: prompt,
      });

      console.log("Response received from Gemini API");

      const text = result.text;

      console.log(
        "Response preview:",
        text?.substring(0, 100) + (text?.length > 100 ? "..." : "")
      );
      console.log("✅ Gemini text request successful");

      return text;
    } catch (error) {
      console.error("❌ Error generating text with Gemini:", error);
      console.error("Error details:", error.stack);
      return "ขออภัย ไม่สามารถสร้างคำตอบได้ในขณะนี้";
    }
  },

  /**
   * Generate response based on image input
   */
  multimodal: async (imageBuffer) => {
    try {
      console.log("======= GEMINI MULTIMODAL REQUEST =======");
      console.log("Image buffer size:", imageBuffer.length, "bytes");

      const prompt =
        "นี่คือภาพอาหารหรือไม่? ถ้าใช่ กรุณาบรรยายว่าเป็นอาหารอะไร มีส่วนประกอบอะไรบ้าง และถ้าเป็นอาหารอีสาน ให้ให้ข้อมูลเพิ่มเติมเกี่ยวกับเมนูนี้ รสชาติ และวิธีรับประทาน";

      const imageBase64 = imageBuffer.toString("base64");

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-pro-latest",
        contents: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64,
            },
          },
        ],
      });

      console.log("Response received from Gemini API");

      const text = result.text;

      console.log(
        "Response preview:",
        text?.substring(0, 100) + (text?.length > 100 ? "..." : "")
      );
      console.log("✅ Gemini multimodal request successful");

      return text;
    } catch (error) {
      console.error(
        "❌ Error generating multimodal response with Gemini:",
        error
      );
      console.error("Error details:", error.stack);
      return "ขออภัย ไม่สามารถวิเคราะห์ภาพได้ในขณะนี้";
    }
  },

  /**
   * Generate contextual chat response
   */
  chat: async (prompt, context = "") => {
    try {
      console.log("======= GEMINI CHAT REQUEST =======");
      console.log("Prompt:", prompt);
      console.log("Context provided:", context ? "Yes" : "No");

      let fullPrompt = prompt;
      if (context) {
        fullPrompt = `${prompt}\nข้อมูลเพิ่มเติม: ${context}`;
      }

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-pro-latest",
        contents: fullPrompt,
      });

      const text = result.text;

      console.log(
        "Response preview:",
        text?.substring(0, 100) + (text?.length > 100 ? "..." : "")
      );
      console.log("✅ Gemini chat request successful");

      return text;
    } catch (error) {
      console.error("❌ Error generating chat response with Gemini:", error);
      console.error("Error details:", error.stack);
      return "ขออภัย ไม่สามารถสร้างคำตอบได้ในขณะนี้";
    }
  },

  /**
   * Generate food-specific response
   */
  foodQuery: async (prompt, recipes = [], foodContext = null) => {
    try {
      console.log("======= GEMINI FOOD QUERY REQUEST =======");
      console.log("Prompt:", prompt);
      console.log("Recipes provided:", recipes.length);
      console.log("Food context provided:", foodContext ? "Yes" : "No");

      let recipeContext = "";
      if (recipes.length > 0) {
        recipeContext =
          "ข้อมูลเมนูอาหารที่มี: " +
          recipes.map((r) => `${r.name} (${r.description})`).join(", ");
      }

      let specificFoodContext = "";
      if (foodContext) {
        specificFoodContext = `
ตอนนี้กำลังสนทนาเกี่ยวกับอาหารชื่อ "${foodContext.name}"
คำอธิบาย: ${foodContext.description || "ไม่มีคำอธิบาย"}
`;

        if (foodContext.ingredients) {
          specificFoodContext += `\nส่วนประกอบ: ${
            Array.isArray(foodContext.ingredients)
              ? foodContext.ingredients.join(", ")
              : foodContext.ingredients
          }`;
        }

        const steps = foodContext.steps || foodContext.instructions;
        if (steps) {
          specificFoodContext += `\nขั้นตอนการทำ: ${
            Array.isArray(steps) ? steps.join(" ") : steps
          }`;
        }
      }

      const systemPrompt = `
คุณเป็นผู้เชี่ยวชาญด้านอาหาร โดยเฉพาะอาหารอีสาน
ตอบคำถามอย่างละเอียด ถูกต้อง และเป็นมิตร

ถ้าคำถามไม่เกี่ยวกับอาหาร ให้ตอบว่า
"ขอโทษค่ะ ฉันเป็นผู้เชี่ยวชาญด้านอาหารเท่านั้น"

${recipeContext}
${specificFoodContext}
`;

      const fullPrompt = `${systemPrompt}\n\nคำถามผู้ใช้:\n${prompt}`;

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-pro-latest",
        contents: fullPrompt,
      });

      const text = result.text;

      console.log(
        "Response preview:",
        text?.substring(0, 100) + (text?.length > 100 ? "..." : "")
      );
      console.log("✅ Gemini food query request successful");

      return text;
    } catch (error) {
      console.error("❌ Error generating food response with Gemini:", error);
      console.error("Error details:", error.stack);
      return "ขออภัย ไม่สามารถตอบคำถามเกี่ยวกับอาหารได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง";
    }
  },

  /**
   * Continue food conversation
   */
  continueFoodConversation: async (prompt, foodContext) => {
    try {
      console.log("======= GEMINI FOOD CONVERSATION REQUEST =======");

      const foodName = foodContext.name;

      const systemPrompt = `
คุณเป็นผู้เชี่ยวชาญอาหารอีสาน
ตอนนี้กำลังพูดถึง "${foodName}"

${foodContext.description ? `คำอธิบาย: ${foodContext.description}` : ""}
${
  foodContext.ingredients
    ? `วัตถุดิบ: ${
        Array.isArray(foodContext.ingredients)
          ? foodContext.ingredients.join(", ")
          : foodContext.ingredients
      }`
    : ""
}
${
  foodContext.steps || foodContext.instructions
    ? `วิธีทำ: ${
        Array.isArray(foodContext.steps || foodContext.instructions)
          ? (foodContext.steps || foodContext.instructions).join(" ")
          : foodContext.steps || foodContext.instructions
      }`
    : ""
}

ตอบโดยยึดบริบทอาหารนี้เสมอ
`;

      const contextualPrompt = `${systemPrompt}\n\nคำถามผู้ใช้:\n${prompt}`;

      const result = await genAI.models.generateContent({
        model: "gemini-1.5-pro-latest",
        contents: contextualPrompt,
      });

      const text = result.text;

      console.log(
        "Response preview:",
        text?.substring(0, 100) + (text?.length > 100 ? "..." : "")
      );
      console.log("✅ Gemini contextualized food query successful");

      return text;
    } catch (error) {
      console.error("❌ Error generating contextualized food response:", error);
      console.error("Error details:", error.stack);
      return "ขออภัย ไม่สามารถตอบคำถามเกี่ยวกับอาหารนี้ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง";
    }
  },
};

module.exports = GeminiUtil;
