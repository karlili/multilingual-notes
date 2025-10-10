import express, { Express, Request, Response } from "express";
import cors from "cors";

import { getNote } from "./db/queries";
import {
  TransaltionRequestPayload,
  TranslatonRequestPayloadSchema,
} from "./domain/TranslationRequestPayload";
import {
  SummarisationRequestPayload,
  SummarisationRequestPayloadSchema,
} from "./domain/SummarisationRequestPayload";

const app: Express = express();
const port: number = 3001;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.redirect("/health");
});

app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    message: "Notes API Server up and running",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/translate", async (req: Request, res: Response) => {
  const validationResult = TranslatonRequestPayloadSchema.safeParse(req.body);

  if (!validationResult.success) {
    console.error(validationResult.error);

    res.status(500).json({
      error: true,
      message: "The request you sent is invalid",
    });
  }

  const parsedPayload = {
    ...(validationResult.data as TransaltionRequestPayload),
  };

  console.log("translation", parsedPayload);

  // Fetch the note from database
  try {
    const note = await getNote(parsedPayload.noteId);

    if (!note || !note.content) {
      res.status(500).json({
        error: true,
        message: "No note is found with the given information",
      });
    }

    /**
     * TODO:
     *  Do translation on the note content
     *  Save the result to the database for the first time,
     *  if existing records is found matching the noteId and languageCode,
     *  then just return it directly from the database
     **/

    const hfResponse = await fetch(
      "https://router.huggingface.co/hf-inference/models/google/madlad400-3b-mt",
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: `${note!.content}`,
          parameters: {
            src_lang: note?.languageCode,
            tgt_lang: parsedPayload.targetLanguageCode,
          },
        }),
      },
    );
    const result: any = await hfResponse.json();
    console.log("huggingface", result);

    /**
     * *******************************************
     */

    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      payload: {
        ...parsedPayload,
        originalLanguage: note?.languageCode,
        translatedText: `[mocking ${parsedPayload.targetLanguageCode} translation] ${result[0].translation_text}`,
        generatedAt: new Date().toUTCString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: true,
      message: "No note is found with the given information",
    });
  }
});

app.post("/api/summarise", async (req: Request, res: Response) => {
  const validationResult = SummarisationRequestPayloadSchema.safeParse(
    req.body,
  );

  if (!validationResult.success) {
    console.error(validationResult.error);

    res.status(500).json({
      error: true,
      message: "The request you sent is invalid",
    });
  }

  const parsedPayload = {
    ...(validationResult.data as SummarisationRequestPayload),
  };

  // Fetch the note from database
  try {
    const note = await getNote(parsedPayload.noteId);

    if (!note) {
      res.status(500).json({
        error: true,
        message: "No note is found with the given information",
      });
    }

    /**
     * TODO:
     *  Do summarisation on the note content
     *  Save the result to the database for the first time,
     *  if existing records is found matching the noteId and languageCode,
     *  then just return it directly from the database
     **/

    const hfResponse = await fetch(
      "https://router.huggingface.co/hf-inference/models/Falconsai/text_summarization",
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: note?.content,
        }),
      },
    );

    const result: any = await hfResponse.json();

    /**
     * ********************************************
     */
    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      payload: {
        ...parsedPayload,
        summary: result[0].summary_text,
        generatedAt: new Date().toUTCString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: true,
      message: "No note is found with the given information",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
