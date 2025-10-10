export async function getHfSummarisation(content: string) {
  const hfResponse = await fetch(
    "https://router.huggingface.co/hf-inference/models/Falconsai/text_summarization",
    {
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        inputs: content,
      }),
    },
  );

  return await hfResponse.json();
}

export async function getHfTranslation(
  originalLanguage: string,
  targetLanguage: string,
  content: string,
) {
  const hfResponse = await fetch(
    "https://router.huggingface.co/hf-inference/models/google/madlad400-3b-mt",
    {
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        inputs: content,
        parameters: {
          src_lang: originalLanguage,
          tgt_lang: targetLanguage,
        },
      }),
    },
  );
  return await hfResponse.json();
}
