// ... existing code at top ...

export async function POST(req: Request) {
  try {
    const { audioBase64, language = "en", directText } = await req.json();

    if (!audioBase64 && !directText) {
      return Response.json(
        { error: "No audio or text provided" },
        { status: 400 }
      );
    }

    const languageName = languageMap[language] || "English";
    const model = client.getGenerativeModel({ model: "gemini-2.0-flash" });

    let transcribedText = directText;

    // Only transcribe if audio is provided
    if (audioBase64) {
      const transcribeResponse = await model.generateContent([
        {
          inlineData: {
            data: audioBase64,
            mimeType: "audio/webm",
          },
        },
        {
          text: `Transcribe this audio to text in ${languageName} language. Just provide the transcribed text, nothing else. Do not translate, only transcribe what was said.`,
        },
      ]);

      transcribedText = transcribeResponse.response.text();
    }

    const explanationResponse = await model.generateContent([
      {
        text: `The user asked in ${languageName}: "${transcribedText}"

Please provide a clear, simple explanation in ${languageName} language. 
Rules:
- Keep it easy to understand and beginner-friendly
- Be concise but complete
- If they asked to explain code, debug, or generate code - provide practical help
- Use simple words, avoid complex jargon
- Format your response in a friendly, conversational way
- Write ONLY in ${languageName}, no English mixing`,
      },
    ]);

    const explanation = explanationResponse.response.text();

    return Response.json({
      success: true,
      transcribed: transcribedText,
      explanation: explanation,
    });
  } catch (error) {
    console.error("[v0] Voice processing error:", error);
    return Response.json(
      { error: "Failed to process audio" },
      { status: 500 }
    );
  }
}
